// One fixed campaign, independent of sports clocks and build profiles.
export const WINTER_END = Date.parse('2027-01-12T00:00:00+03:00')
export const winterEditionActive = (now: number) => Number.isFinite(now) && now < WINTER_END
