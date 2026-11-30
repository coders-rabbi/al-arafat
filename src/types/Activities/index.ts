export type TActivitie = {
  _id: string;
  title: string;
  date: string;
  content: string;
  imageUrl: string[];
  videoUrl: string;
  projectAim: string;
  aimTitle: string;
  benificiary: string;
  benificiaryTitle: string;
  expense_details: string;
  expenseTitle: string;
  projectLocation: string;
  duration: string;
  createdAt: string;
  updatedAt: string;
};

export type TActivitiePayload = {
  title: string;
  content: string;
  imageUrl?: string[];
  videoUrl?: string;
  projectAim: string;
  aimTitle: string;
  benificiary: string;
  benificiaryTitle: string;
  expense_details: string;
  expenseTitle: string;
  projectLocation: string;
  duration: string;
  date: string;
};

export type TUpdatePostPayload = Partial<TActivitiePayload>;
