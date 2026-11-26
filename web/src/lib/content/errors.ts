export class ContentValidationError extends Error {
  override name = 'ContentValidationError';
  readonly documentType: string;
  readonly documentId: string;
  readonly issues: string[];

  constructor(documentType: string, documentId: string, issues: string[]) {
    super(
      `Invalid ${documentType} "${documentId}":\n${issues
        .map((issue) => `  - ${issue}`)
        .join('\n')}`,
    );
    this.documentType = documentType;
    this.documentId = documentId;
    this.issues = issues;
  }
}

export class ContentFetchError extends Error {
  override name = 'ContentFetchError';

  constructor(what: string, cause: unknown) {
    super(`Could not fetch ${what} from the CMS.`, { cause });
  }
}
