import "react-native-url-polyfill/auto";

import { Account, Avatars, Client, ID, TablesDB } from "react-native-appwrite";

const client = new Client()
  .setEndpoint("https://sgp.cloud.appwrite.io/v1")
  .setProject("6b0c2388001cb82db9a8")
  .setPlatform("com.alamin.awesome01");

export const account = new Account(client);
export const avatars = new Avatars(client);

export const tablesDB = new TablesDB(client);
export { client, ID };
