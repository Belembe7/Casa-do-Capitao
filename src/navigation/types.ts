import { NavigatorScreenParams } from '@react-navigation/native';

export type MainTabParamList = {
  Home: undefined;
  Rooms: undefined;
  Booking: { roomId?: string; roomName?: string } | undefined;
  Gallery: undefined;
  Contact: undefined;
};

export type RootStackParamList = {
  MainTabs: NavigatorScreenParams<MainTabParamList>;
  RoomDetail: { roomId: string };
  About: undefined;
  Restaurant: undefined;
  Location: undefined;
  Facilities: undefined;
  Policies: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
