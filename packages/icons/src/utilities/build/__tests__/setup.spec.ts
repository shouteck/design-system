import { beforeEach, describe, expect, it, vi } from 'vitest';
import { setup } from './../setup';
import fs from 'fs';
import path from 'path';

vi.mock('fs');

describe('build/setup', () => {
  const mockIconOutputDir = '/test/output/icons';
  const mockReportOutputDir = '/test/output/reports';

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should remove existing icon output directory if it exists', () => {
    vi.mocked(fs.existsSync).mockReturnValue(true);
    vi.mocked(fs.rmSync).mockImplementation(() => {});
    vi.mocked(fs.mkdirSync).mockImplementation(() => {});
    vi.mocked(fs.unlinkSync).mockImplementation(() => {});

    setup(mockIconOutputDir, mockReportOutputDir);

    expect(fs.existsSync).toHaveBeenCalledWith(mockIconOutputDir);
    expect(fs.rmSync).toHaveBeenCalledWith(mockIconOutputDir, { recursive: true });
  });

  it('should remove existing report files if they exist', () => {
    const reportPath = path.join(mockReportOutputDir, 'report.json');
    const minReportPath = path.join(mockReportOutputDir, 'report.min.json');

    vi.mocked(fs.existsSync).mockImplementation(p => {
      return p === reportPath || p === minReportPath;
    });
    vi.mocked(fs.unlinkSync).mockImplementation(() => {});
    vi.mocked(fs.mkdirSync).mockImplementation(() => {});
    vi.mocked(fs.rmSync).mockImplementation(() => {});

    setup(mockIconOutputDir, mockReportOutputDir);

    expect(fs.unlinkSync).toHaveBeenCalledWith(reportPath);
    expect(fs.unlinkSync).toHaveBeenCalledWith(minReportPath);
  });

  it('should create icon output directory if it does not exist', () => {
    vi.mocked(fs.existsSync).mockReturnValue(false);
    vi.mocked(fs.mkdirSync).mockImplementation(() => {});

    setup(mockIconOutputDir, mockReportOutputDir);

    expect(fs.mkdirSync).toHaveBeenCalledWith(mockIconOutputDir, { recursive: true });
  });

  it('should handle case when no existing files or directories exist', () => {
    vi.mocked(fs.existsSync).mockReturnValue(false);
    vi.mocked(fs.mkdirSync).mockImplementation(() => {});
    vi.mocked(fs.rmSync).mockImplementation(() => {});
    vi.mocked(fs.unlinkSync).mockImplementation(() => {});

    setup(mockIconOutputDir, mockReportOutputDir);

    expect(fs.rmSync).not.toHaveBeenCalled();
    expect(fs.unlinkSync).not.toHaveBeenCalled();
    expect(fs.mkdirSync).toHaveBeenCalledWith(mockIconOutputDir, { recursive: true });
  });
});
