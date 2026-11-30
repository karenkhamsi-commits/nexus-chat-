{isOwner && !selectionMode && (
                          <div className="shrink-0">
                            {confirmSingleId === msg.id ? (
                              <div className="flex items-center gap-1.5">
                                <button
                                  type="button"
                                  disabled={deleting}
                                  onClick={() => void handleBulkDelete([msg.id])}
                                  className="min-h-[32px] rounded bg-[#DC2626] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#B91C1C]"
                                >
                                  Delete
                                </button>
                                <button
                                  type="button"
                                  disabled={deleting}
                                  onClick={() => setConfirmSingleId(null)}
                                  className="min-h-[32px] rounded border border-white/15 px-2 py-1 text-xs text-[#CBD5E1] hover:bg-white/5"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmSingleId(msg.id)}
                                aria-label="Delete message"
                                className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-md text-[#64748B] transition-colors duration-150 hover:bg-white/5 hover:text-[#F87171]"
                              >
                                <Trash2 className="h-4 w-4" aria-hidden="true" />
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
                <div ref={feedEndRef} />
              </div>
            )}
          </div>

          {/* Message Composer */}
          <form
            onSubmit={handleComposerSubmit}
            className="shrink-0 border-t border-white/10 bg-[#0D1015] p-3 sm:px-6 sm:py-4"
          >
            <div className="mx-auto flex max-w-4xl items-end gap-3">
              <div className="relative flex-1">
                <label htmlFor="nexus-message-input" className="sr-only">
                  Message NEXUS
                </label>
                <textarea
                  id="nexus-message-input"
                  rows={1}
                  maxLength={2000}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={handleTextareaKeyDown}
                  placeholder={`Message as ${session.user.username}...`}
                  className="max-h-36 min-h-[44px] w-full resize-none rounded-lg border border-white/15 bg-[#090B0E] px-3.5 py-2.5 text-sm leading-relaxed text-[#F8FAFC] placeholder:text-[#64748B]"
                />
                {draft.length > 1700 && (
                  <span className="mt-1 block text-right font-mono text-[11px] text-[#94A3B8] tabular-nums">
                    {draft.length} / 2000
                  </span>
                )}
              </div>

              <button
                type="submit"
                disabled={sending || draft.trim().length === 0}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap shrink-0"
              >
                <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">Send</span>
              </button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}
