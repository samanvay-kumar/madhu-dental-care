export interface Review {
  id: string
  quote: string
  name: string
  role: string
  avatarSrc: string
  avatarAlt: string
  rating: number
}

export const REVIEWS: Review[] = [
  {
    id: 'review-1',
    quote:
      "I'm very happy with his treatment, the way he shows respect to the patients and hearing problems patiently. The treatment done by him with new technology machines gives fast results. I 100% recommend this clinic for any dental issue.",
    name: 'Ajaykanth',
    role: 'Verified Patient',
    avatarSrc:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD5Xyy-nCAGlbd8woDc2M26phH5ngN8jC_167pwu691aKpwD9r6WUvNRXyI3YrI8msBmvDWWl8kPhLsMfUtJmd3DN_882gKHLtpNfzak8xuEdnN2KvLZ0kT9SCaPcRpAO1N5Fddi3dDkqCQpvq8CqKfGAHuCQrMzF7EMOnIKFG4GW79ym1qXFS5bDRClrLGhh0GBdHVp4V62oYRMYbWqQaDwD-68xqSasnVEi1VgjuRJssIPZaqkK2LOkd_nTa3phXjggmHBgriico',
    avatarAlt: 'Ajaykanth, verified patient',
    rating: 5,
  },
  {
    id: 'review-2',
    quote:
      "I feel Dr. Nihar is one of the best smile makeover dentists in Armoor. Excellent and reliable services with very affordable costs. Thank you doctor for the amazing service!",
    name: 'Busam Narendhara',
    role: 'Verified Patient',
    avatarSrc:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDUTVAAywqsEchVOZ69sURue3O3t-yIk02B7S2avHnvkZr4Mb3jKavMXOvUAxbYeqi_ulNCZ9B5FjS4rsVHbesnINbi9NO3r54LP2zMplV_aV0OO2JmSvd-eXJbQUZccmDCogI2ZModLcUk5T55SuFlA0-W0y4wU0rNwShh2KfgXT7ioAcDWW-eCQFXecKGoUVpvNBetDVu_RYiMhG2-eu6mPAruK2h4heagoy4kkRsrmNXwRkMq-7OTVO_g7ZNZxGDG1iz2L0GyKA',
    avatarAlt: 'Busam Narendhara, verified patient',
    rating: 5,
  },
  {
    id: 'review-3',
    quote:
      "A very hygienic place and overall a pleasant experience. Dr. Nihar took the time to answer all my questions patiently. Highly recommended.",
    name: 'Kanishka Tammadi',
    role: 'Verified Patient',
    avatarSrc:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC58ls1-DiLbBc_Y81DwIp7ZI7rBNK579Eht_3BLCnHn969jAYvuBho3tc3zThNid-W2K51CSW4oBKoa_9TNkjuWvdwv3CH4RvB4-ASYD6G1bsZPHrubEyAVbqAXJ7sXBMuxdaMgLTKlUuyzARx2mKZ_9BtM0Xf8COO988jPWWBvThzmDh_WHKibs1QOaJAdW1ujeIdNZsldnxkqxCb-WE5mHZInl7dQA5nTgShL2KWZsFOAbCRKUi0mB6llQO8NGTIuaVJmLKNUlk',
    avatarAlt: 'Kanishka Tammadi, verified patient',
    rating: 5,
  },
  {
    id: 'review-4',
    quote:
      "Very clean clinic and standard hygiene protocols. Dr. Nihar explains the treatment options clearly without forcing any unnecessary procedures. Happy with my treatment here.",
    name: 'Sandeep Kumar',
    role: 'Verified Patient',
    avatarSrc:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDkOQfFDKz-tTJnnfIzlG4vyMhhjNbLtlnOUmOMppufj3dswASCl19k6jpZPa7dtnF2ikrUwawNNDaszK-L_lPvNTtWjrTkGrW23TyL0KknwjCEDgEwtKa2ptDVpdSz3noFrrsBJY_I2STNd-P1LhOZB-bobvxPvj8fc6RhLPV7P_52hfgKPoArbkgX5Sz4FVI00YX5qNWmiCKfCeqSGGWRWfcKpoRzC9XlhMX_b2xJKgkcIaHPMx_jN5hJTgFjpeIDy9ZjPAdrsps',
    avatarAlt: 'Sandeep Kumar, verified patient',
    rating: 5,
  },
  {
    id: 'review-5',
    quote:
      "Gentle treatment experience. I was quite scared of root canal therapy but Dr. Nihar performed it with absolute care and zero pain. The clinic is neat and easy to reach.",
    name: 'Radhika Patel',
    role: 'Verified Patient',
    avatarSrc:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD5Xyy-nCAGlbd8woDc2M26phH5ngN8jC_167pwu691aKpwD9r6WUvNRXyI3YrI8msBmvDWWl8kPhLsMfUtJmd3DN_882gKHLtpNfzak8xuEdnN2KvLZ0kT9SCaPcRpAO1N5Fddi3dDkqCQpvq8CqKfGAHuCQrMzF7EMOnIKFG4GW79ym1qXFS5bDRClrLGhh0GBdHVp4V62oYRMYbWqQaDwD-68xqSasnVEi1VgjuRJssIPZaqkK2LOkd_nTa3phXjggmHBgriico',
    avatarAlt: 'Radhika Patel, verified patient',
    rating: 5,
  },
  {
    id: 'review-6',
    quote:
      "Excellent diagnosis and affordable costs for everyone in Armur. Best dental clinic near Sri Rama hospital area. Extremely happy with the results.",
    name: 'Mohd. Feroz',
    role: 'Verified Patient',
    avatarSrc:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDUTVAAywqsEchVOZ69sURue3O3t-yIk02B7S2avHnvkZr4Mb3jKavMXOvUAxbYeqi_ulNCZ9B5FjS4rsVHbesnINbi9NO3r54LP2zMplV_aV0OO2JmSvd-eXJbQUZccmDCogI2ZModLcUk5T55SuFlA0-W0y4wU0rNwShh2KfgXT7ioAcDWW-eCQFXecKGoUVpvNBetDVu_RYiMhG2-eu6mPAruK2h4heagoy4kkRsrmNXwRkMq-7OTVO_g7ZNZxGDG1iz2L0GyKA',
    avatarAlt: 'Mohd. Feroz, verified patient',
    rating: 5,
  },
]
