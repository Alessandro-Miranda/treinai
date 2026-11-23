import { DocumentData, WhereFilterOp, WithFieldValue } from 'firebase/firestore';

export interface IAddDocumentParams<T extends DocumentData> {
  collection: string;
  collectionId?: string;
  data: WithFieldValue<T>;
}

export interface IGetDocumentParams {
  collection: string;
  documentId: string;
}

export interface IUpdateDocParams<T extends DocumentData> extends IGetDocumentParams {
  data: T;
}

interface IQueryParam {
  fieldPath: string;
  operator: WhereFilterOp;
  value: unknown;
}

export interface IFindAllParams {
  collection: string;
  queryParams: IQueryParam | IQueryParam[];
}
