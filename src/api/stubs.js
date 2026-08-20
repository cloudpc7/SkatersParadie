function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function fetchFollowedAndSelfPage() {
  await wait(200);
  return {
    items: [],
    nextCursor: null,
  };
}

export async function fetchMeStub(user) {
  await wait(200);
  return {
    id: user.id,
    handle: user.handle,
    displayName: user.displayName,
    bio: "Skateboard social — profile stub.",
    followerCount: 0,
    followingCount: 0,
    provider: user.provider,
  };
}

export async function fetchUserStub(id) {
  await wait(200);
  return {
    id,
    handle: `skater-${String(id).slice(-4)}`,
    displayName: "Skater",
    bio: "Public profile stub.",
    followerCount: 0,
    followingCount: 0,
  };
}

export async function fetchFollowersStub() {
  await wait(200);
  return [];
}

export async function fetchFollowingStub() {
  await wait(200);
  return [];
}

export async function fetchPostStub(id) {
  await wait(200);
  return {
    id,
    authorId: "stub",
    authorHandle: "skater",
    body: "Post stub — social feed only.",
  };
}
