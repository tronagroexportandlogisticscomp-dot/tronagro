import { prisma } from "@/lib/prisma";
import ApprovalForm from "./approval-form";
import ApprovalCard from "./approval-card";

export default async function AdminApprovalsPage() {
  let profile = await prisma.companyProfile.findFirst({
    include: {
      approvals: {
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!profile) {
    profile = await prisma.companyProfile.create({
      data: {},
      include: {
        approvals: {
          orderBy: { createdAt: "desc" },
        },
      },
    });
  }

  return (
    <div className="grid gap-6">
      <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
        <h1 className="text-lg font-bold text-zinc-950 sm:text-xl">
          Approvals & Certifications
        </h1>
        <p className="mt-1 text-sm leading-6 text-zinc-800">
          Manage company approvals, certificates, and trust documents.
        </p>
      </div>

      <ApprovalForm companyId={profile.id} />

      <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 className="text-base font-bold text-zinc-950 sm:text-lg">
          Existing Approvals
        </h2>

        {profile.approvals.length ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {profile.approvals.map((approval) => (
              <ApprovalCard
                key={approval.id}
                id={approval.id}
                title={approval.title}
                imageUrl={approval.imageUrl}
              />
            ))}
          </div>
        ) : (
          <p className="mt-4 text-sm leading-6 text-zinc-800">
            No approvals or certificates added yet.
          </p>
        )}
      </div>
    </div>
  );
}
