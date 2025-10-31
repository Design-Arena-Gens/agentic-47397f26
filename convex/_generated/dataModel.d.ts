/* eslint-disable */
/**
 * Generated data model types.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 */

import { AnyDataModel } from "convex/server";
import type { GenericId } from "convex/values";

export type Id<TableName extends TableNames> = GenericId<TableName>;

export type DataModel = AnyDataModel;

export type TableNames = "users" | "groups" | "expenses" | "settlements" | "aiInsights" | "budgetAlerts";
