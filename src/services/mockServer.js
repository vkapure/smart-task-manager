// Stands in for the real API in demo mode (see apiClient.js). It answers the
// requests described in docs/API.md and keeps its data in localStorage.
// Passwords are saved as plain text, so never use it for real accounts.
import { getDateString } from "@/utils/dates";

const STORAGE_KEY = "demoDatabase";

function daysAgo(days) {
  return new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();
}

function createDatabase() {
  return {
    nextId: 5,
    users: [
      {
        id: 1,
        name: "Test User",
        email: "test@example.com",
        password: "12345678",
      },
    ],
    tasks: [
      {
        id: 2,
        owner_id: 1,
        title: "Complete React interview preparation",
        description: "Revise React hooks and routing",
        priority: "medium",
        status: "todo",
        due_date: getDateString(2),
        created_at: daysAgo(1),
      },
      {
        id: 3,
        owner_id: 1,
        title: "Complete project documentation",
        description: "Update the project README",
        priority: "high",
        status: "in-progress",
        due_date: getDateString(-1),
        created_at: daysAgo(2),
      },
      {
        id: 4,
        owner_id: 1,
        title: "Practice JavaScript",
        description: "Revise closures and prototypes",
        priority: "low",
        status: "todo",
        due_date: null,
        created_at: daysAgo(3),
      },
    ],
  };
}

function loadDatabase() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? createDatabase();
  } catch {
    return createDatabase();
  }
}

function ok(data = null, status = 200) {
  return { status, data };
}

function fail(status, detail) {
  return { status, data: { detail } };
}

function toUserResponse({ id, name, email }) {
  return { id, name, email };
}

function toTaskResponse({ owner_id: _ownerId, ...task }) {
  return task;
}

function findUserByEmail(db, email) {
  return db.users.find(
    (user) => user.email.toLowerCase() === email.toLowerCase(),
  );
}

const EMAIL_TAKEN = "An account with this email already exists.";

const publicRoutes = {
  "POST /auth/signup": ({ db, body }) => {
    if (findUserByEmail(db, body.email)) {
      return fail(409, EMAIL_TAKEN);
    }
    const user = { id: db.nextId++, ...body };
    db.users.push(user);
    return ok(toUserResponse(user), 201);
  },

  "POST /auth/login": ({ db, body }) => {
    const user = findUserByEmail(db, body.get("username"));
    if (!user || user.password !== body.get("password")) {
      return fail(401, "Incorrect email or password.");
    }
    return ok({ access_token: `demo-${user.id}`, token_type: "bearer" });
  },

  // A real API emails the reset link. Demo mode can't, so it returns the token
  // and the page shows the link instead.
  "POST /auth/forgot-password": ({ db, body }) => {
    const user = findUserByEmail(db, body.email);
    return ok({ demo_reset_token: user ? `reset-${user.id}` : null }, 202);
  },

  "POST /auth/reset-password": ({ db, body }) => {
    const user = db.users.find(({ id }) => body.token === `reset-${id}`);
    if (!user) {
      return fail(400, "This reset link is invalid or has expired.");
    }
    user.password = body.new_password;
    return ok(null, 204);
  },
};

const privateRoutes = {
  "GET /auth/me": ({ user }) => ok(toUserResponse(user)),

  "PATCH /auth/me": ({ db, user, body }) => {
    const emailOwner = findUserByEmail(db, body.email);
    if (emailOwner && emailOwner !== user) {
      return fail(409, EMAIL_TAKEN);
    }
    Object.assign(user, body);
    return ok(toUserResponse(user));
  },

  "POST /auth/change-password": ({ user, body }) => {
    if (user.password !== body.current_password) {
      return fail(400, "Your current password is incorrect.");
    }
    user.password = body.new_password;
    return ok(null, 204);
  },

  "GET /tasks": ({ db, user }) => {
    const tasks = db.tasks.filter((task) => task.owner_id === user.id);
    return ok(tasks.map(toTaskResponse));
  },

  "POST /tasks": ({ db, user, body }) => {
    const task = {
      ...body,
      id: db.nextId++,
      owner_id: user.id,
      created_at: new Date().toISOString(),
    };
    db.tasks.push(task);
    return ok(toTaskResponse(task), 201);
  },

  "PATCH /tasks/:id": ({ task, body }) => {
    Object.assign(task, body);
    return ok(toTaskResponse(task));
  },

  "DELETE /tasks/:id": ({ db, task }) => {
    db.tasks.splice(db.tasks.indexOf(task), 1);
    return ok(null, 204);
  },
};

export async function handleRequest({ method, path, body, token }) {
  const db = loadDatabase();
  const taskId = path.match(/^\/tasks\/(.+)$/)?.[1];
  const route = taskId ? `${method} /tasks/:id` : `${method} ${path}`;

  let response;
  if (publicRoutes[route]) {
    response = publicRoutes[route]({ db, body });
  } else {
    const user = db.users.find(({ id }) => token === `demo-${id}`);
    if (!user) {
      return fail(401, "Your session has expired. Please log in again.");
    }
    const task = db.tasks.find(
      ({ id, owner_id }) => String(id) === taskId && owner_id === user.id,
    );
    if (taskId && !task) {
      return fail(404, "Task not found.");
    }
    response = privateRoutes[route]({ db, user, task, body });
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  return response;
}
