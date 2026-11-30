export type TButtonStatus = "active" | "inactive";

export type TButton = {
  _id: string;
  buttonName: string;
  buttonLink: string;
  buttonStatus: TButtonStatus;
  createdAt: string;
  updatedAt: string;
};

export type TButtonPayload = {
  buttonName: string;
  buttonLink: string;
  buttonStatus?: TButtonStatus;
};

export type TUpdateButtonPayload = Partial<TButtonPayload>;