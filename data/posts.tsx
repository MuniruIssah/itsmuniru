import { IPost } from "@/types";
import {
  movaAdminPortalThread,
  movaAboutThread,
  movaBackendThread,
} from "./posts/mova";
import { replyFactory } from "@/utils/replyFactory";
import { mallyAbout, mallyBackendThread, mallyFrontendThread } from "./posts/mallyhealth";
import { origoThread } from "./posts/origohealth";
import { maeThread, trialViuThread, viuhealthBackendThread, viuhealthCIThread, viuhealthWebAppsThread } from "./posts/viuhealth";
import {  gtbankThreads } from "./posts/gtbank";
import {
  penseAboutThread,
  penseAdminThread,
  penseDashboardThread,
} from "./posts/pensehealth";

export const posts: IPost[] = [
  ...penseAdminThread,
  ...penseDashboardThread,
  ...penseAboutThread,
  ...mallyFrontendThread,
  ...mallyBackendThread,
  ...mallyAbout,
  ...movaAdminPortalThread,
  ...movaBackendThread,
  ...movaAboutThread,
  ...trialViuThread,
  ...maeThread,
  ...viuhealthBackendThread,
  ...viuhealthWebAppsThread,
  ...viuhealthCIThread,
  ...gtbankThreads,
  ...origoThread
];
export { replyFactory };
