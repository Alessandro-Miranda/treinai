import { DocumentData, PartialWithFieldValue, WhereFilterOp } from 'firebase/firestore';

export interface IAddDocumentParams {
  collection: string;
  collectionId: string;
  data: PartialWithFieldValue<DocumentData>;
}

export interface IGetDocumentParams {
  collection: string;
  collectionId: string;
}

interface IQueryParam {
  fieldPath: string;
  operator: WhereFilterOp;
  value: unknown;
}

export interface IFindAllParams {
  collection: string;
  queryParams: IQueryParam;
}
