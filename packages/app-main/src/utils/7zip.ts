import { app } from 'electron'
import { path7z } from '7z-bin'
import {
  SevenZipError,
  SevenZipPathError,
  SevenZipTimeoutError,
  SevenZipWrapper as BundledSevenZipWrapper,
} from '7z-bin'
import type { SevenZipResult, SevenZipWrapperOptions } from '7z-bin'
import { AppError, ERRORS } from '@scnexus/app-shared/errors/app.error'
import { reportOperationWarning } from './operation-warnings'

export function resolveBundledBinaryPath(): string {
  return app.isPackaged || process.env.NODE_ENV === 'production'
    ? path7z.replace('app.asar', 'app.asar.unpacked')
    : path7z
}

export class SevenZipWrapper extends BundledSevenZipWrapper {
  constructor(options: SevenZipWrapperOptions = {}) {
    super({ ...options, binaryPath: options.binaryPath ?? resolveBundledBinaryPath() })
  }
}

export const sevenZip = new SevenZipWrapper()

export function reportSevenZipWarning(result: SevenZipResult): void {
  reportOperationWarning(
    new AppError(
      ERRORS.ARCHIVE_WARNING,
      { message: '7-Zip completed with warnings' },
      {
        cause: new SevenZipError(
          result.stderr.trim() || result.stdout.trim() || '7-Zip completed with warnings',
          result,
        ),
      },
    ),
  )
}

export { SevenZipError, SevenZipPathError, SevenZipTimeoutError }
export type {
  SevenZipAddOptions,
  SevenZipCmdOptions,
  SevenZipCommandApi,
  SevenZipCommonOptions,
  SevenZipCompressionLevel,
  SevenZipCreateOptions,
  SevenZipCreateStreamOptions,
  SevenZipEntry,
  SevenZipExtractOptions,
  SevenZipHashAlgorithm,
  SevenZipListOptions,
  SevenZipListResult,
  SevenZipProgress,
  SevenZipReadFileOptions,
  SevenZipRenamePair,
  SevenZipResult,
  SevenZipStreamAddOptions,
  SevenZipTreeNode,
  SevenZipUpdateOptions,
  SevenZipWrapperOptions,
} from '7z-bin'
