import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

export type TabParamList = {
  Home: undefined;
  Trips: undefined;
  Journal: undefined;
  Gallery: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Tabs: NavigatorScreenParams<TabParamList> | undefined;
  CityDetail: { cityId: string };
  PlaceDetail: { placeId: string };
  PlanCreate: { cityId: string; placeIds: string[] };
  PlanDetail: { tripId: string };
  JournalForm: { entryId?: string; cityId?: string } | undefined;
  JournalDetail: { entryId: string };
  PhotoDetail: { photoId: string };
};

export type RootScreenProps<T extends keyof RootStackParamList> = NativeStackScreenProps<RootStackParamList, T>;

export type TabScreenProps<T extends keyof TabParamList> = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, T>,
  NativeStackScreenProps<RootStackParamList>
>;
