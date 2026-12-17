import { type MigrateUpArgs, type MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/*
 * 跟进档案补「跟进状态」列（打样中 / 已成交）。
 *
 * 跟进记录从「沟通流水账」改成「一个客户一档」后，需要一个 stage 字段
 * 在列表里一眼区分状态。旧数据没有这一列，默认按「打样中」处理即可。
 */
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  ALTER TABLE "payload"."follow_ups" ADD COLUMN IF NOT EXISTS "stage" varchar DEFAULT 'sampling';`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  ALTER TABLE "payload"."follow_ups" DROP COLUMN IF EXISTS "stage";`)
}
