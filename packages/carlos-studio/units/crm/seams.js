/**
 * The two seams Deals needs from its host: the Posts records the media kit
 * reads its numbers from, and People, whose picker and save the deal editor
 * uses for a deal's contact. The app fills them; without a host the kit shows
 * the numbers the person typed and the picker answers nothing.
 */

/** @import { PostRecord } from "./types.ts" */

/** @typedef {{ id: string, name: string, tels: string[], emails: string[] }} PickedPerson */
/** @typedef {{ id?: string, name: string, tels: string[], emails: string[] }} PersonToSave */

/** @type {() => Promise<PostRecord[]>} */
let postsReader = async () => [];
/** @type {() => Promise<PickedPerson[]>} */
let personPicker = async () => [];
/** @type {(person: PersonToSave) => Promise<unknown>} */
let personSaver = async () => null;

/**
 * Fill the seams once, when the app starts. `pickPerson` asks People's picker
 * and `savePerson` writes a card into the app's own People source.
 * @param {{
 *   posts?: () => Promise<PostRecord[]>,
 *   pickPerson?: () => Promise<PickedPerson[]>,
 *   savePerson?: (person: PersonToSave) => Promise<unknown>,
 * }} seams
 */
export const configureCrm = ({ posts, pickPerson, savePerson } = {}) => {
  if (posts !== undefined) postsReader = posts;
  if (pickPerson !== undefined) personPicker = pickPerson;
  if (savePerson !== undefined) personSaver = savePerson;
};

/** @returns {Promise<PostRecord[]>} */
export const readPosts = () => postsReader();

/** @returns {Promise<PickedPerson[]>} */
export const pickPerson = () => personPicker();

/** @param {PersonToSave} person @returns {Promise<unknown>} */
export const savePerson = (person) => personSaver(person);
