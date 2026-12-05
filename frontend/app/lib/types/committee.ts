export type Position = {
  id: string;
  name: string;
};

export type Committee = {
  id: string;
  name: string;
  code: string;
  agenda: string | null;
  positions: Position[];
};

export type GetCommitteesResponse = {
  data: Committee[];
};
