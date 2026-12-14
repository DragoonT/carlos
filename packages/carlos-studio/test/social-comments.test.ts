// node-only
import assert from "node:assert/strict";
import test from "node:test";
import {
  commentAge,
  commentKey,
  flattenComments,
  groupByPost,
  isAnswered,
  isFromProfile,
  itemsForTab,
  summarizeComments,
} from "../social/lib/comments.js";

/** @import { Post, SocialProfile } from "../social/types.ts" */

const profile = /** @type {SocialProfile} */ (/** @type {unknown} */ ({ id: "p1", handle: "@Meetup.Rio", instagramAccountId: "ig1" }));
const other = /** @type {SocialProfile} */ (/** @type {unknown} */ ({ id: "p2", handle: "second", instagramAccountId: "ig2" }));
const sunset = /** @type {Post} */ (/** @type {unknown} */ ({ id: "s", title: "Sunset" }));
const beach = /** @type {Post} */ (/** @type {unknown} */ ({ id: "b", title: "Beach" }));

test("a reply from the profile's account id or handle answers a comment", () => {
  assert.equal(isAnswered({ id: "c", replies: { data: [{ id: "r", from: { id: "ig1" } }] } }, profile), true);
  assert.equal(isAnswered({ id: "c", replies: { data: [{ id: "r", from: { id: "x", username: "meetup.rio" } }] } }, profile), true);
  assert.equal(isAnswered({ id: "c", replies: { data: [{ id: "r", username: "MEETUP.RIO" }] } }, profile), true);
  assert.equal(isAnswered({ id: "c", replies: { data: [{ id: "r", from: { id: "fan", username: "fan" } }] } }, profile), false);
  assert.equal(isAnswered({ id: "c" }, profile), false);
});

test("the profile's own comment is recognised by id or by handle", () => {
  assert.equal(isFromProfile({ id: "c", from: { id: "ig1" } }, profile), true);
  assert.equal(isFromProfile({ id: "c", username: "meetup.rio" }, profile), true);
  assert.equal(isFromProfile({ id: "c", username: "fan" }, profile), false);
  assert.equal(isFromProfile({ id: "c" }, { handle: "", instagramAccountId: null }), false);
});

test("the comments of several posts flatten newest first, without the profile's own", () => {
  const byKey = {
    [commentKey("s", "p1")]: [
      { id: "a", username: "ana", timestamp: "2026-09-26T08:00:00+0000" },
      { id: "own", username: "meetup.rio", timestamp: "2026-09-26T11:00:00+0000" },
      { id: "t", username: "tom", timestamp: "2026-09-26T10:00:00+0000", replies: { data: [{ id: "r", from: { id: "ig1" } }] } },
    ],
    [commentKey("b", "p2")]: [{ id: "g", username: "spam", hidden: true, timestamp: "2026-09-26T09:00:00+0000" }],
  };
  const items = flattenComments([{ post: sunset, profile }, { post: beach, profile: other }], byKey);
  assert.deepEqual(items.map((item) => item.comment.id), ["t", "g", "a"]);
  assert.deepEqual(items.map((item) => [item.postId, item.profileId, item.answered, item.hidden]), [
    ["s", "p1", true, false],
    ["b", "p2", false, true],
    ["s", "p1", false, false],
  ]);
  assert.equal(items[0].post, sunset);
  assert.equal(items[1].profile, other);
});

test("a private reply answers the comment it names", () => {
  const byKey = { [commentKey("s", "p1")]: [{ id: "a", username: "ana" }] };
  const [item] = flattenComments([{ post: sunset, profile }], byKey, { privateReplies: { a: "2026-09-26T10:00:00.000Z" } });
  assert.equal(item.answered, true);
});

test("the counts leave hidden comments out of the unanswered ones", () => {
  const items = flattenComments(
    [{ post: sunset, profile }, { post: beach, profile }],
    {
      [commentKey("s", "p1")]: [{ id: "a", username: "ana" }, { id: "t", username: "tom" }],
      [commentKey("b", "p1")]: [{ id: "g", username: "spam", hidden: true }, { id: "l", username: "lucas", replies: { data: [{ id: "r", username: "meetup.rio" }] } }],
    },
  );
  const inbox = summarizeComments(items);
  assert.equal(inbox.items, items);
  assert.equal(inbox.unanswered, 2);
  assert.equal(inbox.hidden, 1);
  assert.equal(inbox.posts, 1);
  assert.deepEqual(itemsForTab(items, "unanswered").map((item) => item.comment.id).sort(), ["a", "t"]);
  assert.deepEqual(itemsForTab(items, "hidden").map((item) => item.comment.id), ["g"]);
  assert.equal(itemsForTab(items, "all").length, 4);
  assert.deepEqual(summarizeComments([]), { items: [], unanswered: 0, hidden: 0, posts: 0 });
});

test("the items group by post in the order each post first appears", () => {
  const items = flattenComments([{ post: sunset, profile }, { post: beach, profile }], {
    [commentKey("s", "p1")]: [{ id: "a", timestamp: "2026-09-26T08:00:00Z" }, { id: "t", timestamp: "2026-09-26T12:00:00Z" }],
    [commentKey("b", "p1")]: [{ id: "g", timestamp: "2026-09-26T10:00:00Z" }],
  });
  const groups = groupByPost(items);
  assert.deepEqual(groups.map((group) => [group.postId, group.items.map((item) => item.comment.id)]), [["s", ["t", "a"]], ["b", ["g"]]]);
  assert.equal(groups[1].post, beach);
  assert.deepEqual(groupByPost([]), []);
});

test("a comment's age reads in minutes, hours, days, then weeks", () => {
  const now = Date.parse("2026-09-26T12:00:00Z");
  assert.equal(commentAge("2026-09-26T11:59:50Z", now), "1m");
  assert.equal(commentAge("2026-09-26T11:15:00Z", now), "45m");
  assert.equal(commentAge("2026-09-26T10:00:00+0000", now), "2h");
  assert.equal(commentAge("2026-09-25T11:00:00Z", now), "1d");
  assert.equal(commentAge("2026-09-10T12:00:00Z", now), "2w");
  assert.equal(commentAge("", now), "");
  assert.equal(commentAge("soon", now), "");
});
