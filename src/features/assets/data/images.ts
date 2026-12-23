import type { AssetId } from './assets';

export const assetImages: Record<
  AssetId,
  { source: number; aspectRatio: number }
> = {
  villa: {
    source: require('../../../../assets/images/app/family-mansion.png'),
    aspectRatio: 335 / 597,
  },
  chopper: {
    source: require('../../../../assets/images/app/chopper.png'),
    aspectRatio: 400 / 223,
  },
  jet: {
    source: require('../../../../assets/images/app/jet.png'),
    aspectRatio: 400 / 223,
  },
  car: {
    source: require('../../../../assets/images/app/rolls.png'),
    aspectRatio: 225 / 400,
  },
  limo: {
    source: require('../../../../assets/images/app/luxury/limo.jpg'),
    aspectRatio: 900 / 506,
  },
  supercar: {
    source: require('../../../../assets/images/app/luxury/supercar.jpg'),
    aspectRatio: 900 / 506,
  },
  convertible: {
    source: require('../../../../assets/images/app/luxury/convertible.jpg'),
    aspectRatio: 900 / 506,
  },
  suv: {
    source: require('../../../../assets/images/app/luxury/suv.jpg'),
    aspectRatio: 900 / 506,
  },
  nightchopper: {
    source: require('../../../../assets/images/app/luxury/nightchopper.jpg'),
    aspectRatio: 900 / 506,
  },
  redchopper: {
    source: require('../../../../assets/images/app/luxury/redchopper.jpg'),
    aspectRatio: 900 / 506,
  },
  yachtchopper: {
    source: require('../../../../assets/images/app/luxury/yachtchopper.jpg'),
    aspectRatio: 900 / 506,
  },
  twinrotor: {
    source: require('../../../../assets/images/app/luxury/twinrotor.jpg'),
    aspectRatio: 900 / 506,
  },
  blackjet: {
    source: require('../../../../assets/images/app/luxury/blackjet.jpg'),
    aspectRatio: 900 / 506,
  },
  jumbo: {
    source: require('../../../../assets/images/app/luxury/jumbo.jpg'),
    aspectRatio: 900 / 506,
  },
  supersonic: {
    source: require('../../../../assets/images/app/luxury/supersonic.jpg'),
    aspectRatio: 900 / 506,
  },
  seaplane: {
    source: require('../../../../assets/images/app/luxury/seaplane.jpg'),
    aspectRatio: 900 / 506,
  },
  beachvilla: {
    source: require('../../../../assets/images/app/luxury/beachvilla.jpg'),
    aspectRatio: 900 / 506,
  },
  chalet: {
    source: require('../../../../assets/images/app/luxury/chalet.jpg'),
    aspectRatio: 900 / 506,
  },
  desertpalace: {
    source: require('../../../../assets/images/app/luxury/desertpalace.jpg'),
    aspectRatio: 900 / 506,
  },
  penthouse: {
    source: require('../../../../assets/images/app/luxury/penthouse.jpg'),
    aspectRatio: 900 / 506,
  },
};
