/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 */

export const api = {
  expenses: {
    createExpense: { _functionName: "expenses:createExpense" },
    getExpense: { _functionName: "expenses:getExpense" },
    getGroupExpenses: { _functionName: "expenses:getGroupExpenses" },
    getUserExpenses: { _functionName: "expenses:getUserExpenses" },
    updateExpense: { _functionName: "expenses:updateExpense" },
    deleteExpense: { _functionName: "expenses:deleteExpense" },
    getRecentExpenses: { _functionName: "expenses:getRecentExpenses" },
  },
  groups: {
    createGroup: { _functionName: "groups:createGroup" },
    getGroup: { _functionName: "groups:getGroup" },
    getUserGroups: { _functionName: "groups:getUserGroups" },
    addMemberToGroup: { _functionName: "groups:addMemberToGroup" },
    updateGroup: { _functionName: "groups:updateGroup" },
    deleteGroup: { _functionName: "groups:deleteGroup" },
  },
  users: {
    createUser: { _functionName: "users:createUser" },
    getUserByClerkId: { _functionName: "users:getUserByClerkId" },
    getUser: { _functionName: "users:getUser" },
    updateUserSettings: { _functionName: "users:updateUserSettings" },
    getAllUsers: { _functionName: "users:getAllUsers" },
  },
  settlements: {
    createSettlement: { _functionName: "settlements:createSettlement" },
    settlePayment: { _functionName: "settlements:settlePayment" },
    getUserSettlements: { _functionName: "settlements:getUserSettlements" },
    getGroupSettlements: { _functionName: "settlements:getGroupSettlements" },
    calculateBalances: { _functionName: "settlements:calculateBalances" },
  },
};

export const internal = api;
