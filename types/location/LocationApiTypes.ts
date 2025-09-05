
export interface LocationRow {
  id: string;
  service: string;
  status: string;
  communication: string;
  count: number; 
}

export type LocationCreatePayload = Omit<LocationRow, 'id'>;
export type LocationUpdatePayload = LocationRow;
