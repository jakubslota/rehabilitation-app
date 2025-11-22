export type ProfileType = {
  id: string;
  firstName: string;
  email: string;
  password: string;

  favorites?: string[];
  finished?: FinishedCategory[];
};

export type FinishedCategory = {
  categoryId: string;
  date: Date;
};
