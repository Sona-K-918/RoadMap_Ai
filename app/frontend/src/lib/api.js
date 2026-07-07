"import axios from \"axios\";

const BASE_URL = process.env.REACT_APP_BACKEND_URL;

export const api = axios.create({
  baseURL: `${BASE_URL}/api/v1`,
  timeout: 90000,
  headers: {
  \"Content-Type\": \"application/json\" },
});

export async function parseResume(file) {
  const form = new FormData();
  form.append(\"file\", file);
  const { data } = await api.post(\"/parse-resume\", form, {
    headers: {
  \"Content-Type\": \"multipart/form-data\" },
  });
  return data;
}

export async function fetchRoles() {
  const { data } = await api.get(\"/roles\");
  return data.roles;
}

export async function analyzeGap({ technical, soft, dreamRoleId }) {
  const { data } = await api.post(\"/analyze-gap\", {
    current_technical_skills: technical,
    current_soft_skills: soft,
    dream_role_id: dreamRoleId,
  });
return data;
}
"