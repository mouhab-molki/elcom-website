// نقاط النهاية — خريطة مطابقة لعقد wsCallAPI.php (type 1,2,3).
export const ENDPOINTS = Object.freeze({
  cities: Object.freeze({
    name: 'cities',
    type: 1,
    build: () => ({}),
  }),
  gates: Object.freeze({
    name: 'gates',
    type: 2,
    build: ({ cityId = '', filter = '' } = {}) => ({
      cityId,
      vFilter: filter,
    }),
  }),
  points: Object.freeze({
    name: 'points',
    type: 3,
    build: ({ cityId = '', filter = '' } = {}) => ({
      cityId,
      vFilter: filter,
    }),
  }),
});
