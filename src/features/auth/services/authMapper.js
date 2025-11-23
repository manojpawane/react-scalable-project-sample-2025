export const authMapper = (response) => {
  return {
    id: response.user_id,
    name: `${response.first_name} ${response.last_name}`,
    email: response.email_address,
    token: response.token,
    refreshToken: response.refresh,
    role: response.role,
    lastLogin: new Date(response.last_login_ts * 1000),
  };
};
