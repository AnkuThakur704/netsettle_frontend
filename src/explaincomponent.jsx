
import { useEffect } from "react";

const Explaincomponent = ({ onClose, explanation, explainloading }) => {
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === "Escape") onClose();
        };

        document.addEventListener("keydown", handleEscape);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleEscape);
            document.body.style.overflow = "";
        };
    }, [onClose]);

    // if (!explanation) return null;
    if(!explanation && !explainloading) return null

    const formatAmount = (amount) =>
        `₹${Number(amount).toLocaleString("en-IN")}`;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center
                       bg-black/40 p-4 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                className="relative max-h-[90vh] w-full max-w-3xl
                           overflow-y-auto rounded-2xl border
                           border-white/10 bg-gray-900 p-6 text-white shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close button */}
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 flex h-9 w-9
                               items-center justify-center rounded-full
                               text-gray-400 transition hover:bg-white/10
                               hover:text-white"
                    aria-label="Close explanation"
                >
                    ✕
                </button>

                {explainloading ? (
    <div className="flex min-h-80 items-center justify-center">
        <p className="animate-pulse text-lg font-medium text-gray-300">
            Loading...
        </p>
    </div>
) : (
    <>
        {/* Your existing explanation content */}

        {/* Title */}
                <h2 className="mb-3 pr-12 text-2xl font-bold">
                    {explanation.title}
                </h2>

                {/* Summary */}
                <div className="mb-8 rounded-xl border border-white/10 bg-white/5 p-4">
                    <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-400">
                        Overview
                    </h3>
                    <p className="leading-relaxed text-gray-200">
                        {explanation.summary}
                    </p>
                </div>

                {/* Transaction breakdown */}
                <section className="mb-8">
                    <h3 className="mb-4 text-lg font-semibold">
                        Transaction Breakdown
                    </h3>

                    <div className="space-y-4">
                        {explanation.transactionBreakdown?.map((transaction) => (
                            <div
                                key={transaction.transactionNumber}
                                className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                            >
                                <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
                                    <div>
                                        <p className="text-xs text-gray-400">
                                            Transaction {transaction.transactionNumber}
                                        </p>
                                        <h4 className="text-lg font-semibold">
                                            {transaction.transactionName}
                                        </h4>
                                    </div>

                                    <div className="text-right">
                                        <p className="text-lg font-bold">
                                            {formatAmount(transaction.amount)}
                                        </p>
                                        <p className="text-sm text-gray-400">
                                            Paid by {transaction.paidBy}
                                        </p>
                                    </div>
                                </div>

                                <p className="mb-4 leading-relaxed text-gray-300">
                                    {transaction.explanation}
                                </p>

                                {/* Balance changes */}
                                {transaction.balanceChanges?.length > 0 && (
                                    <div className="border-t border-white/10 pt-3">
                                        <h5 className="mb-3 text-sm font-semibold text-gray-300">
                                            Balance Changes
                                        </h5>

                                        <div className="space-y-3">
                                            {transaction.balanceChanges.map(
                                                (change, index) => (
                                                    <div
                                                        key={`${change.member}-${index}`}
                                                        className="rounded-lg bg-black/20 p-3"
                                                    >
                                                        <div className="mb-1 flex flex-wrap justify-between gap-2">
                                                            <span className="font-medium">
                                                                {change.member}
                                                            </span>

                                                            <span className="text-sm font-semibold">
                                                                Change: {formatAmount(change.change)}
                                                            </span>
                                                        </div>

                                                        <p className="text-sm text-gray-400">
                                                            {formatAmount(change.previousBalance)}
                                                            {" → "}
                                                            {formatAmount(change.newBalance)}
                                                        </p>

                                                        {change.explanation && (
                                                            <p className="mt-2 text-sm leading-relaxed text-gray-300">
                                                                {change.explanation}
                                                            </p>
                                                        )}
                                                    </div>
                                                )
                                            )}
                                        </div>
                                    </div>
                                )}

                                {/* Transaction data issue */}
                                {transaction.dataIssue && (
                                    <div className="mt-3 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-200">
                                        {transaction.dataIssue}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>

                {/* Settlement explanation */}
                {explanation.settlementExplanation && (
                    <section className="mb-8 rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-5">
                        <h3 className="mb-4 text-lg font-semibold">
                            Settlement Explanation
                        </h3>

                        <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <div className="rounded-lg bg-black/20 p-3">
                                <p className="text-sm text-gray-400">
                                    Payer
                                </p>
                                <p className="mt-1 font-semibold">
                                    {explanation.settlementExplanation.payer}
                                </p>
                            </div>

                            <div className="rounded-lg bg-black/20 p-3">
                                <p className="text-sm text-gray-400">
                                    Receiver
                                </p>
                                <p className="mt-1 font-semibold">
                                    {explanation.settlementExplanation.receiver}
                                </p>
                            </div>

                            <div className="rounded-lg bg-black/20 p-3">
                                <p className="text-sm text-gray-400">
                                    Payment Amount
                                </p>
                                <p className="mt-1 text-xl font-bold text-emerald-400">
                                    {formatAmount(explanation.settlementExplanation.amount)}
                                </p>
                            </div>

                            <div className="rounded-lg bg-black/20 p-3">
                                <p className="text-sm text-gray-400">
                                    Settlement Status
                                </p>
                                <p className="mt-1 font-semibold capitalize">
                                    {explanation.settlementExplanation.settlementStatus}
                                </p>
                            </div>
                        </div>

                        <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <div>
                                <p className="text-sm text-gray-400">
                                    Debt Before Settlement
                                </p>
                                <p className="mt-1 font-semibold">
                                    {explanation.settlementExplanation.totalDebtBeforeSettlement == null
                                        ? "Not determined"
                                        : formatAmount(
                                            explanation.settlementExplanation.totalDebtBeforeSettlement
                                        )}
                                </p>
                            </div>

                            <div>
                                <p className="text-sm text-gray-400">
                                    Remaining Debt
                                </p>
                                <p className="mt-1 font-semibold">
                                    {explanation.settlementExplanation.remainingDebtAfterSettlement == null
                                        ? "Not determined"
                                        : formatAmount(
                                            explanation.settlementExplanation.remainingDebtAfterSettlement
                                        )}
                                </p>
                            </div>
                        </div>

                        <p className="leading-relaxed text-gray-300">
                            {explanation.settlementExplanation.explanation}
                        </p>
                    </section>
                )}

                {/* Data issues */}
                {explanation.dataIssues?.length > 0 && (
                    <section className="mb-6 rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
                        <h3 className="mb-3 font-semibold text-amber-300">
                            Data Issues
                        </h3>

                        <ul className="list-inside list-disc space-y-2 text-sm text-gray-300">
                            {explanation.dataIssues.map((issue, index) => (
                                <li key={index}>
                                    {typeof issue === "string"
                                        ? issue
                                        : JSON.stringify(issue)}
                                </li>
                            ))}
                        </ul>
                    </section>
                )}

                {/* Bottom close button
                <div className="flex justify-end border-t border-white/10 pt-4">
                    <button
                        onClick={onClose}
                        className="rounded-lg bg-white/10 px-5 py-2.5
                                   font-medium transition hover:bg-white/20"
                    >
                        Close
                    </button>
                </div> */}
    </>
)}

            </div>
        </div>
    );
};

export default Explaincomponent;

