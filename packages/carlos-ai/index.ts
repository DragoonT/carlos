/**
 * @file Carlos's pure parts, exported in one place: the tools and their environment, the gate,
 * the models, the loop and the system prompt.
 */
export { TOOLS, runTool, schemaProblem, toolNamed, validateInput } from "./tools.ts";
export type { Environment, Tool, ToolInputSchema, ToolOutcome, ToolProperty, ToolRisk, ToolSchema, ToolSource, ToolType } from "./tools.ts";
export { frameTools, mergeTools } from "./webmcp.ts";
export type { CarlosChoice, FrameTools, FrameToolsOptions, SkippedFrameTool, WebMcpCall, WebMcpOwner, WebMcpResult, WebMcpTool } from "./webmcp.ts";
export { gate } from "./policy.ts";
export type { Gate } from "./policy.ts";
export { THING_LABEL_MAX, THING_TEXT_MAX, levelTaking, thingContext, thingTypeOk, thingWords } from "./thing.ts";
export type { Pointed, Thing, ThingOwner, ThingWords } from "./thing.ts";
export { SYSTEM_PROMPT, chatModel, hostModel, pairedHostModel, toolsNow } from "./models.ts";
export type { ChatModelOptions, Fetch, HostModelOptions, Model, ModelEvent, PairedHostModelOptions, RunTool, ToolList } from "./models.ts";
export { PairedSession, pairedEndpoints } from "./session.ts";
export type { HostEndpoints, OpenedSession, PairedSessionOptions } from "./session.ts";
export { hostTasks } from "./host-tasks.ts";
export type { HostProject, HostTask, HostTaskAdd, HostTaskState, HostTaskUpdate, HostTasks } from "./host-tasks.ts";
export { hostLinks } from "./host-links.ts";
export type { HostLink, HostLinkAdd, HostLinkCover, HostLinkNote, HostLinkState, HostLinkUpdate, HostLinks } from "./host-links.ts";
export { hostControl } from "./host-control.ts";
export type { HostControl, HostControlOptions, HostControlEvent, HostControlEventKind, HostControlJob, HostControlListenAnswer, HostControlListenRequest, HostControlMode, HostControlReason } from "./host-control.ts";
export { hostSessions } from "./host-sessions.ts";
export type { HostCommandAnswer, HostLimitWindow, HostOffer, HostOffers, HostPage, HostPageItem, HostPageNode, HostRequest, HostRow, HostRowPatchHunk, HostRowResult, HostRowSubagent, HostRowTodo, HostRowWindow, HostRowsOptions, HostSessionAnswer, HostSessionAnswerEntry, HostSessionAnswerRequest, HostSessionLimit, HostSessionSend, HostSessionSnapshot, HostSessionSnapshotOptions, HostStartAnswer, HostStartRequest, HostSessions, HostSessionSummary, HostSuggestion } from "./host-sessions.ts";
export { pairWithHost, pairWithLink } from "./pairing.ts";
export type { PairWithHostOptions, PairWithLinkOptions, PairedHost, Pairing } from "./pairing.ts";
export { correctionText, createTurnControl, runTurn, stepsToUndoAfter, undoSteps } from "./loop.ts";
export type { CorrectionTextOptions, RunTurnOptions, StepRecord, TurnControl, TurnEvent, UndoStepsResult } from "./loop.ts";
export { brazilianAccent, brazilianWord, phonemeIds } from "./voice.ts";
export type { PhonemeIdMap } from "./voice.ts";
