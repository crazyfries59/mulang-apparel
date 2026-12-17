import type { CollectionConfig } from "payload";
import { crmAccess } from "../lib/crm/access.ts";
import { FOLLOW_UP_CHANNELS, toOptions } from "../lib/crm/options.ts";

/* 跟进档案：一个客户一档，只记录有过生意来往（打样中 / 已成交）客户的重点进展。
   不是沟通流水账 —— 不记每一句话，只留值得回看的关键信息和文件。
   当前版本只做界面整理，不新增文件字段、不接上传逻辑，等要用再接。 */

const FOLLOW_UP_STAGES = [
  { value: "sampling", label: "打样中" },
  { value: "won", label: "已成交" },
] as const;

export const FollowUps: CollectionConfig = {
  slug: "follow-ups",
  labels: { singular: "跟进档案", plural: "跟进档案" },
  admin: {
    useAsTitle: "customer",
    defaultColumns: ["customer", "stage", "nextFollowUpAt", "updatedAt"],
    group: "客户与销售",
    description: "每个「打样中 / 已成交」的客户开一档，只记重点和文件。想回看某位客户点进去看详情。",
  },
  defaultSort: "-updatedAt",
  access: crmAccess,
  hooks: {
    beforeChange: [({ data, operation, req }) => {
      if (operation === "create" && !data.author && req.user) return { ...data, author: req.user.id };
      return data;
    }],
    afterChange: [async ({ doc, req }) => {
      const customerId = typeof doc.customer === "object" ? doc.customer?.id : doc.customer;
      if (!customerId || !doc.nextFollowUpAt) return doc;
      await req.payload.update({
        collection: "customers",
        id: customerId,
        req,
        data: { nextFollowUpAt: doc.nextFollowUpAt },
      });
      return doc;
    }],
  },
  fields: [
    { name: "customer", type: "relationship", relationTo: "customers", label: "客户", required: true, index: true },
    {
      name: "stage",
      type: "select",
      label: "跟进状态",
      defaultValue: "sampling",
      options: toOptions(FOLLOW_UP_STAGES),
      admin: {
        position: "sidebar",
        description: "打样中 / 已成交。只给有过生意来往的客户建档。",
      },
    },
    {
      name: "content",
      type: "textarea",
      label: "重点内容",
      admin: {
        description: "自由写重点：寄了什么样品、批了哪个色、谈到什么价、什么时候交货。有新进展就往下追加一行，不用开新档。",
      },
    },
    {
      name: "summary",
      type: "text",
      label: "一句话摘要",
      admin: {
        description: "列表里这一档一眼能看出是什么，例如「寄了黑色卫衣样品，等确认克重」。",
      },
    },
    {
      name: "nextFollowUpAt",
      type: "date",
      label: "下次跟进",
      admin: { position: "sidebar", date: { pickerAppearance: "dayOnly", displayFormat: "yyyy-MM-dd" } },
    },
    {
      name: "date",
      type: "date",
      label: "最近沟通时间",
      defaultValue: () => new Date().toISOString(),
      admin: { position: "sidebar", date: { pickerAppearance: "dayAndTime" } },
    },
    {
      name: "channel",
      type: "select",
      label: "主要渠道",
      defaultValue: "whatsapp",
      options: toOptions(FOLLOW_UP_CHANNELS),
      admin: { position: "sidebar" },
    },
    {
      name: "author",
      type: "relationship",
      relationTo: "users",
      label: "负责人",
      admin: { position: "sidebar" },
    },
  ],
};
