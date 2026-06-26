import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { rooms as roomData } from '../data/rooms';
import { facilities as facilityData, homeHighlights as highlightData } from '../data/features';
import { galleryItems, galleryCategories } from '../data/gallery';
import { Room, Feature, GalleryItem } from '../types';

export const useTranslatedRooms = (): Room[] => {
  const { t } = useTranslation();

  return useMemo(
    () =>
      roomData.map((room) => ({
        ...room,
        name: t(`roomTypes.${room.id}.name`),
        shortDescription: t(`roomTypes.${room.id}.shortDescription`),
        description: t(`roomTypes.${room.id}.description`),
        amenities: t(`roomTypes.${room.id}.amenities`, {
          returnObjects: true,
        }) as string[],
      })),
    [t],
  );
};

export const useTranslatedRoom = (roomId: string): Room | undefined => {
  const rooms = useTranslatedRooms();
  return useMemo(() => rooms.find((r) => r.id === roomId), [rooms, roomId]);
};

export const useTranslatedFacilities = (): Feature[] => {
  const { t } = useTranslation();

  return useMemo(
    () =>
      facilityData.map((f) => ({
        ...f,
        title: t(`facilitiesList.${f.id}.title`),
        description: t(`facilitiesList.${f.id}.description`),
      })),
    [t],
  );
};

export const useTranslatedHighlights = (): Feature[] => {
  const { t } = useTranslation();

  return useMemo(
    () =>
      highlightData.map((f) => ({
        ...f,
        title: t(`highlights.${f.id}.title`),
        description: t(`highlights.${f.id}.description`),
      })),
    [t],
  );
};

export const useTranslatedGallery = () => {
  const { t } = useTranslation();

  const categories = useMemo(
    () =>
      galleryCategories.map((cat) => ({
        ...cat,
        label: t(`gallery.categories.${cat.key}`),
      })),
    [t],
  );

  const items: GalleryItem[] = useMemo(
    () =>
      galleryItems.map((item) => ({
        ...item,
        title: t(`gallery.items.${item.id}`),
      })),
    [t],
  );

  return { categories, items };
};

export const useRoomNames = (): string[] => {
  const rooms = useTranslatedRooms();
  return useMemo(() => rooms.map((r) => r.name), [rooms]);
};
