"use client";

import {
  ArrowUpRight,
  Bell,
  BookOpen,
  BrainCircuit,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronRight,
  Circle,
  Clock3,
  Command,
  Dumbbell,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  Menu,
  MoreHorizontal,
  Plus,
  Search,
  Sparkles,
  Target,
  WalletCards,
  X,
} from "lucide-react";
import { FormEvent, useEffect, useRef, useState } from "react";
import { captureInputSchema } from "@/contracts/capture";

type TaskUrgency = "Now" | "Today" | "Later";

type Task = {
  id: string;
  title: string;
  project: string;
  time: string;
  duration: string;
  urgency: TaskUrgency;
  done: boolean;
};

type InboxItem = {
  id: string;
  content: string;
  type: "Idea" | "Task" | "Note";
  status: "Review" | "Promoted" | "Deferred";
};

const navigation = [
  { label: "Today", icon: LayoutDashboard, active: true },
  { label: "Calendar", icon: CalendarDays },
  { label: "Inbox", icon: Inbox, badge: "3" },
  { label: "Projects", icon: FolderKanban },
  { label: "Goals", icon: Target },
  { label: "Finance", icon: WalletCards },
  { label: "Health & Fitness", icon: Dumbbell },
  { label: "Agency", icon: Building2 },
  { label: "Learning", icon: BookOpen },
  { label: "Knowledge", icon: BrainCircuit },
];

const initialTasks: Task[] = [
  {
    id: "rto-pilot",
    title: "Define the RTO voice-agent pilot",
    project: "RTO voice agent",
    time: "09:30",
    duration: "45m",
    urgency: "Now",
    done: false,
  },
  {
    id: "bhavesh",
    title: "Outline Bhavesh's website and intro posts",
    project: "Bhavesh client work",
    time: "12:10",
    duration: "40m",
    urgency: "Today",
    done: false,
  },
  {
    id: "abhishek",
    title: "Choose three directions for the pre-launch page",
    project: "Abhishek fashion launch",
    time: "18:15",
    duration: "50m",
    urgency: "Today",
    done: false,
  },
  {
    id: "resume",
    title: "Finish the first resume variant",
    project: "Remote job search",
    time: "20:00",
    duration: "35m",
    urgency: "Today",
    done: false,
  },
  {
    id: "review",
    title: "Clear one avoided item from the inbox",
    project: "Minimum day",
    time: "20:45",
    duration: "20m",
    urgency: "Later",
    done: false,
  },
];

const initialInbox: InboxItem[] = [
  {
    id: "capture-1",
    content: "A short list of pilot questions for the ten RTO customers.",
    type: "Task",
    status: "Review",
  },
  {
    id: "capture-2",
    content: "A reference for the medical AI evaluation agency thesis.",
    type: "Idea",
    status: "Review",
  },
  {
    id: "capture-3",
    content: "A note about improving the Saturday review questions.",
    type: "Note",
    status: "Review",
  },
];

const timeline = [
  { time: "06:30", title: "Run + mobility", detail: "Training", tone: "training" },
  { time: "08:00", title: "Commute + office", detail: "Fixed", tone: "fixed" },
  { time: "09:30", title: "RTO voice-agent pilot", detail: "Focus · 45m", tone: "focus" },
  { time: "12:10", title: "Client delivery block", detail: "Bhavesh · 40m", tone: "work" },
  { time: "17:30", title: "Boxing", detail: "Training", tone: "training" },
  { time: "18:15", title: "Creative direction", detail: "Abhishek · 50m", tone: "work" },
  { time: "20:00", title: "Resume variant", detail: "Career · 35m", tone: "focus" },
];

function captureType(value: string): InboxItem["type"] {
  const normalized = value.toLowerCase();

  if (normalized.includes("idea") || normalized.includes("what if")) {
    return "Idea";
  }

  if (normalized.startsWith("need to") || normalized.startsWith("todo")) {
    return "Task";
  }

  return "Note";
}

export function TodayWorkspace() {
  const [tasks, setTasks] = useState(initialTasks);
  const [inboxItems, setInboxItems] = useState(initialInbox);
  const [capture, setCapture] = useState("");
  const [captureFeedback, setCaptureFeedback] = useState("");
  const [mobileNavigationOpen, setMobileNavigationOpen] = useState(false);
  const captureInput = useRef<HTMLInputElement>(null);

  const selectedTasks = tasks.filter((task) => !task.done).slice(0, 5);
  const completedCount = tasks.filter((task) => task.done).length;
  const focusTask = selectedTasks.find((task) => task.urgency === "Now") ?? selectedTasks[0];
  const reviewCount = inboxItems.filter((item) => item.status === "Review").length;

  useEffect(() => {
    function handleKeydown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        captureInput.current?.focus();
      }

      if (event.key === "Escape") {
        setMobileNavigationOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeydown);
    return () => window.removeEventListener("keydown", handleKeydown);
  }, []);

  function submitCapture(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsedCapture = captureInputSchema.safeParse({ rawContent: capture });

    if (!parsedCapture.success) {
      setCaptureFeedback("Add a capture");
      captureInput.current?.focus();
      return;
    }

    const content = parsedCapture.data.rawContent;

    setInboxItems((items) => [
      {
        id: `capture-${Date.now()}`,
        content,
        type: captureType(content),
        status: "Review",
      },
      ...items,
    ]);
    setCapture("");
    setCaptureFeedback("Captured");
    window.setTimeout(() => setCaptureFeedback(""), 1600);
  }

  function toggleTask(taskId: string) {
    setTasks((items) =>
      items.map((task) =>
        task.id === taskId ? { ...task, done: !task.done } : task,
      ),
    );
  }

  function deferTask(taskId: string) {
    setTasks((items) =>
      items.map((task) =>
        task.id === taskId
          ? { ...task, urgency: "Later", time: "Unscheduled" }
          : task,
      ),
    );
  }

  function promoteInboxItem(item: InboxItem) {
    setInboxItems((items) =>
      items.map((inboxItem) =>
        inboxItem.id === item.id
          ? { ...inboxItem, status: "Promoted" }
          : inboxItem,
      ),
    );

    if (item.type === "Task" && selectedTasks.length < 5) {
      setTasks((items) => [
        ...items,
        {
          id: `task-${item.id}`,
          title: item.content,
          project: "Inbox review",
          time: "Unscheduled",
          duration: "25m",
          urgency: "Later",
          done: false,
        },
      ]);
    }
  }

  function deferInboxItem(itemId: string) {
    setInboxItems((items) =>
      items.map((item) =>
        item.id === itemId ? { ...item, status: "Deferred" } : item,
      ),
    );
  }

  return (
    <div className="lifeos-shell">
      <aside className={`sidebar ${mobileNavigationOpen ? "sidebar-open" : ""}`}>
        <div className="brand-lockup">
          <div className="brand-mark" aria-hidden="true">
            <Sparkles size={18} strokeWidth={2.3} />
          </div>
          <div>
            <p className="brand-name">LifeOS</p>
            <p className="brand-subtitle">Personal operating system</p>
          </div>
          <button
            className="icon-button sidebar-close"
            type="button"
            onClick={() => setMobileNavigationOpen(false)}
            aria-label="Close navigation"
            title="Close navigation"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="primary-navigation" aria-label="Main navigation">
          <p className="nav-label">Workspace</p>
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                className={`nav-item ${item.active ? "nav-item-active" : ""}`}
                type="button"
                key={item.label}
                aria-current={item.active ? "page" : undefined}
                title={item.label}
              >
                <Icon size={18} strokeWidth={1.9} />
                <span>{item.label}</span>
                {item.badge ? <span className="nav-badge">{reviewCount}</span> : null}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="review-note">
            <CalendarDays size={16} strokeWidth={1.8} />
            <div>
              <p>Weekly review</p>
              <span>Saturday · 30 min</span>
            </div>
          </div>
          <button className="sidebar-profile" type="button" title="Owner settings">
            <span className="profile-avatar">SL</span>
            <span>
              <strong>Owner workspace</strong>
              <small>Local preview</small>
            </span>
            <MoreHorizontal size={17} />
          </button>
        </div>
      </aside>

      <main className="workspace-main" id="today">
        <header className="workspace-header">
          <button
            className="icon-button mobile-menu"
            type="button"
            onClick={() => setMobileNavigationOpen(true)}
            aria-label="Open navigation"
            title="Open navigation"
          >
            <Menu size={20} />
          </button>
          <div>
            <p className="eyebrow">Tuesday · 14 July</p>
            <h1>Good morning.</h1>
          </div>
          <div className="header-actions">
            <button
              className="icon-button"
              type="button"
              onClick={() => captureInput.current?.focus()}
              aria-label="Focus capture"
              title="Focus capture"
            >
              <Search size={18} />
            </button>
            <button className="icon-button notification-button" type="button" aria-label="Notifications" title="Notifications">
              <Bell size={18} />
              <span className="notification-dot" aria-hidden="true" />
            </button>
          </div>
        </header>

        <form className="capture-bar" onSubmit={submitCapture}>
          <Command size={17} className="capture-command" aria-hidden="true" />
          <input
            ref={captureInput}
            value={capture}
            onChange={(event) => setCapture(event.target.value)}
            placeholder="Capture a task, thought, idea, or link"
            aria-label="Capture a task, thought, idea, or link"
          />
          {captureFeedback ? <span className="capture-feedback">{captureFeedback}</span> : null}
          <kbd>Ctrl K</kbd>
          <button className="capture-submit" type="submit" aria-label="Save capture" title="Save capture">
            <Plus size={18} strokeWidth={2.4} />
          </button>
        </form>

        <section className="focus-strip" aria-label="Current focus">
          <div className="focus-ident">
            <span className="focus-pulse" aria-hidden="true" />
            <div>
              <p className="eyebrow">Current focus</p>
              <h2>{focusTask?.title ?? "Choose one stabilizing action"}</h2>
              <p>{focusTask?.project ?? "Today"} · {focusTask?.duration ?? "25m"}</p>
            </div>
          </div>
          <div className="focus-actions">
            <span className="focus-window"><Clock3 size={15} /> 09:30–10:15</span>
            <button className="text-action" type="button">
              Open focus <ArrowUpRight size={15} />
            </button>
          </div>
        </section>

        <div className="today-grid">
          <section className="surface-panel timeline-panel" aria-labelledby="schedule-heading">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Calendar</p>
                <h2 id="schedule-heading">Day timeline</h2>
              </div>
              <button className="icon-button compact-button" type="button" aria-label="Open calendar" title="Open calendar">
                <CalendarDays size={17} />
              </button>
            </div>

            <div className="calendar-summary">
              <span><strong>3h 10m</strong> planned focus</span>
              <span><strong>2</strong> fixed anchors</span>
            </div>

            <ol className="timeline-list">
              {timeline.map((entry) => (
                <li className="timeline-item" key={`${entry.time}-${entry.title}`}>
                  <time>{entry.time}</time>
                  <span className={`timeline-rail timeline-${entry.tone}`} aria-hidden="true" />
                  <div>
                    <strong>{entry.title}</strong>
                    <span>{entry.detail}</span>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="surface-panel tasks-panel" aria-labelledby="tasks-heading">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Selected work</p>
                <h2 id="tasks-heading">Today&apos;s five</h2>
              </div>
              <span className="task-counter">{selectedTasks.length}/5</span>
            </div>

            <div className="task-list">
              {selectedTasks.length ? (
                selectedTasks.map((task) => (
                  <article className={`task-row task-${task.urgency.toLowerCase()}`} key={task.id}>
                    <button
                      className="task-check"
                      type="button"
                      onClick={() => toggleTask(task.id)}
                      aria-label={`Mark ${task.title} complete`}
                      title="Mark complete"
                    >
                      <Circle size={19} strokeWidth={1.8} />
                    </button>
                    <div className="task-copy">
                      <div className="task-title-row">
                        <h3>{task.title}</h3>
                        <span className={`urgency urgency-${task.urgency.toLowerCase()}`}>{task.urgency}</span>
                      </div>
                      <p>{task.project} · {task.time} · {task.duration}</p>
                    </div>
                    <button
                      className="icon-button task-defer"
                      type="button"
                      onClick={() => deferTask(task.id)}
                      aria-label={`Defer ${task.title}`}
                      title="Move out of today"
                    >
                      <ChevronRight size={17} />
                    </button>
                  </article>
                ))
              ) : (
                <div className="empty-state">
                  <CheckCircle2 size={22} />
                  <p>The selected work is clear.</p>
                  <span>Choose a single next action when you are ready.</span>
                </div>
              )}
            </div>

            {completedCount ? <p className="completed-note">{completedCount} completed in this local session</p> : null}
          </section>

          <section className="signal-panel" aria-labelledby="signal-heading">
            <div className="signal-topline">
              <Sparkles size={17} strokeWidth={2.1} />
              <p className="eyebrow">Signal</p>
            </div>
            <h2 id="signal-heading">The RTO pilot is the strongest revenue move.</h2>
            <p>
              Ten ready customers make a small, scoped pilot more valuable than starting a new
              product thread today.
            </p>
            <button className="signal-action" type="button">
              Define the pilot <ArrowUpRight size={16} />
            </button>
          </section>

          <section className="surface-panel inbox-panel" aria-labelledby="inbox-heading">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Unprocessed</p>
                <h2 id="inbox-heading">Inbox review</h2>
              </div>
              <span className="task-counter">{reviewCount}</span>
            </div>
            <div className="inbox-list">
              {inboxItems.slice(0, 3).map((item) => (
                <article className="inbox-row" key={item.id}>
                  <div className="inbox-type">{item.type.slice(0, 1)}</div>
                  <div className="inbox-copy">
                    <p>{item.content}</p>
                    <span>{item.status}</span>
                  </div>
                  {item.status === "Review" ? (
                    <div className="inbox-actions">
                      <button
                        className="icon-button accept-button"
                        type="button"
                        onClick={() => promoteInboxItem(item)}
                        aria-label={`Promote ${item.content}`}
                        title="Promote"
                      >
                        <Check size={16} />
                      </button>
                      <button
                        className="icon-button"
                        type="button"
                        onClick={() => deferInboxItem(item.id)}
                        aria-label={`Defer ${item.content}`}
                        title="Defer"
                      >
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  ) : null}
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>

      <nav className="mobile-navigation" aria-label="Mobile navigation">
        {navigation.slice(0, 5).map((item) => {
          const Icon = item.icon;
          return (
            <button className={`mobile-nav-item ${item.active ? "mobile-nav-active" : ""}`} type="button" key={item.label}>
              <Icon size={18} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}