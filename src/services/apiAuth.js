import supabase, { supabaseUrl } from "./supabase";

export async function signup({ fullName, email, password, captchaToken }) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        fullName,
        avatar: "",
      },
      captchaToken,
    },
  });

  if (error) throw new Error(error.message);

  return data;
}

export async function login({ email, password, captchaToken }) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
    options: { captchaToken },
  });

  if (error) throw new Error(error.message);
  return data;
}

export async function logout() {
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error(error.message);
}

export async function getSession() {
  const { data, error } = await supabase.auth.getSession();
  if (error) throw new Error(error.message);
  return data.session;
}

export async function getCurrentUser() {
  const session = await getSession();
  if (!session) return null;

  const { data, error } = await supabase.auth.getUser();

  if (error) throw new Error(error.message);
  return data?.user;
}

// calls callback on every login/out + returns an unsubscribe function
export function onAuthChange(callback) {
  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange((_event, session) => callback(session));

  return () => subscription.unsubscribe();
}

export async function updateCurrentUser({
  password,
  currentPassword,
  fullName,
  avatar,
}) {
  let updateData;
  if (password) updateData = { password, current_password: currentPassword };
  if (fullName) updateData = { data: { fullName } };

  const { data, error: initialUpdateUserError } =
    await supabase.auth.updateUser(updateData);

  if (initialUpdateUserError)
    throw new Error(
      `${initialUpdateUserError.message} ${initialUpdateUserError.code}`,
    );

  if (!avatar) return data;

  const fileName = `avatar-${data.user.id}-${Math.random()}`;

  const { error: storageError } = await supabase.storage
    .from("avatars")
    .upload(fileName, avatar);

  if (storageError) throw new Error(storageError.message);

  const { data: updatedUser, error: followingUpdateUserError } =
    await supabase.auth.updateUser({
      data: {
        avatar: `${supabaseUrl}/storage/v1/object/public/avatars/${fileName}`,
      },
    });

  if (followingUpdateUserError)
    throw new Error(
      `${followingUpdateUserError.message} ${followingUpdateUserError.code}`,
    );

  return updatedUser;
}
