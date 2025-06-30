import { z } from "zod";

export const bioSchema = z.object({
  ownExperienceLevel: z.string().min(1, "Experience level must not be blank"),
  ownPace: z.string().min(1, "Pace must not be blank"),
  ownRegion: z.string().min(1, "Region must not be blank"),
  ownLanguages: z.array(z.string()).min(1, "At least one language must be selected"),
  ownHikeTypes: z.array(z.string()).min(1, "At least one hike type must be selected"),
});
