import * as fs from 'fs';
import * as path from 'path';
import Mocha from 'mocha';

const {
  EVENT_RUN_BEGIN,
  EVENT_RUN_END,
  EVENT_TEST_PASS,
  EVENT_TEST_FAIL,
  EVENT_SUITE_BEGIN,
} = Mocha.Runner.constants;

interface TestResult {
  suite: string;
  testName: string;
  status: 'PASS' | 'FAIL';
  duration: number;
  error?: string;
  timestamp: string;
}

class CsvReporter {
  private results: TestResult[] = [];
  private currentSuite: string = '';
  private startTime: Date = new Date();

  constructor(runner: Mocha.Runner, options?: any) {
    const reportDir = path.resolve(__dirname, '../test-reports');
    
    // Create report directory if it doesn't exist
    if (!fs.existsSync(reportDir)) {
      fs.mkdirSync(reportDir, { recursive: true });
    }

    runner
      .once(EVENT_RUN_BEGIN, () => {
        this.startTime = new Date();
        console.log('\n📊 CSV Reporter: Test run started');
      })
      .on(EVENT_SUITE_BEGIN, (suite: Mocha.Suite) => {
        if (suite.title) {
          this.currentSuite = suite.title;
        }
      })
      .on(EVENT_TEST_PASS, (test: Mocha.Test) => {
        this.results.push({
          suite: this.currentSuite,
          testName: test.title,
          status: 'PASS',
          duration: test.duration || 0,
          timestamp: new Date().toISOString(),
        });
      })
      .on(EVENT_TEST_FAIL, (test: Mocha.Test, err: Error) => {
        this.results.push({
          suite: this.currentSuite,
          testName: test.title,
          status: 'FAIL',
          duration: test.duration || 0,
          error: err.message.replace(/,/g, ';').replace(/\n/g, ' '),
          timestamp: new Date().toISOString(),
        });
      })
      .once(EVENT_RUN_END, () => {
        this.generateCsvReport(reportDir);
      });
  }

  private generateCsvReport(reportDir: string): void {
    const endTime = new Date();
    const totalDuration = endTime.getTime() - this.startTime.getTime();
    
    // Generate filename with timestamp
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').split('.')[0];
    const filename = `test-results-${timestamp}.csv`;
    const filepath = path.join(reportDir, filename);

    // CSV Header
    const header = 'Suite,Test Name,Status,Duration (ms),Error,Timestamp\n';
    
    // CSV Rows
    const rows = this.results.map(result => {
      return [
        `"${result.suite}"`,
        `"${result.testName}"`,
        result.status,
        result.duration,
        result.error ? `"${result.error}"` : '',
        result.timestamp,
      ].join(',');
    }).join('\n');

    // Summary
    const passed = this.results.filter(r => r.status === 'PASS').length;
    const failed = this.results.filter(r => r.status === 'FAIL').length;
    const total = this.results.length;
    
    const summaryRows = [
      '',
      'SUMMARY',
      `Total Tests,${total}`,
      `Passed,${passed}`,
      `Failed,${failed}`,
      `Pass Rate,${total > 0 ? ((passed / total) * 100).toFixed(2) : 0}%`,
      `Total Duration,${totalDuration}ms`,
      `Start Time,${this.startTime.toISOString()}`,
      `End Time,${endTime.toISOString()}`,
    ].join('\n');

    // Write to CSV file
    const csvContent = header + rows + '\n' + summaryRows;
    fs.writeFileSync(filepath, csvContent, 'utf-8');

    console.log(`\n📊 CSV Report saved to: ${filepath}`);
    console.log(`📈 Test Summary: ${passed} passed, ${failed} failed, ${total} total`);
    console.log(`⏱️  Total Duration: ${(totalDuration / 1000).toFixed(2)}s\n`);

    // Also create a latest.csv for easy access
    const latestPath = path.join(reportDir, 'latest.csv');
    fs.writeFileSync(latestPath, csvContent, 'utf-8');
  }
}

export = CsvReporter;
