import { prisma } from "@/lib/prisma";

export const AUDIT_ACTIONS = {
  USER_LOGIN: "user.login",
  USER_LOGOUT: "user.logout",
  USER_LOGIN_BLOCKED: "user.login_blocked",
  EMPLOYEE_VIEW: "employee.view",
  EMPLOYEE_LIST: "employee.list",
  EMPLOYEE_CREATE: "employee.create",
  EMPLOYEE_EDIT: "employee.edit",
  EMPLOYEE_DELETE: "employee.delete",
  EMPLOYEE_SENSITIVE_REVEAL: "employee.sensitive_reveal",
  TEMPLATE_UPLOAD: "template.upload",
  TEMPLATE_DELETE: "template.delete",
  DRAFT_CREATE: "draft.create",
  DRAFT_EDIT: "draft.edit",
  DRAFT_APPROVE: "draft.approve",
  DRAFT_REJECT: "draft.reject",
  EMAIL_SENT: "email.sent",
  EXPORT_CREATED: "export.created",
} as const;

interface LogAuditParams {
  userId?: string | null;
  userEmail: string;
  action: string;
  resourceType?: string;
  resourceId?: string;
  metadata?: Record<string, unknown>;
  request?: Request;
}

export async function logAudit(params: LogAuditParams): Promise<void> {
  try {
    let ipAddress: string | undefined;
    let userAgent: string | undefined;

    if (params.request) {
      ipAddress =
        params.request.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
        params.request.headers.get("x-real-ip") ??
        undefined;
      userAgent = params.request.headers.get("user-agent") ?? undefined;
    }

    await prisma.auditLog.create({
      data: {
        userId: params.userId ?? null,
        userEmail: params.userEmail,
        action: params.action,
        resourceType: params.resourceType ?? null,
        resourceId: params.resourceId ?? null,
        metadata: params.metadata ? JSON.stringify(params.metadata) : null,
        ipAddress: ipAddress ?? null,
        userAgent: userAgent ?? null,
      },
    });
  } catch (err) {
    console.error("[audit] Failed to write audit log:", err);
  }
}
