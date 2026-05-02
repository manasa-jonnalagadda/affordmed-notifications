const BASE_URL = "http://20.207.122.201/evaluation-service";

let token: string = "";

export const authenticate = async () => {
  const res = await fetch(`${BASE_URL}/auth`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: "lakshmimanasa_jonnalagadda@srmap.edu.in",
      name: "lakshmi manasa jonnalagadda",
      rollNo: "AP23110010570",
      accessCode: "QkbpxH",
      clientID: "256aef2-3361-43af-bcf3-152600e9a3d0",
      clientSecret: "ZyduwXUGxdwHPbBR",
    }),
  });

  const data = await res.json();
  token = data.access_token;
};

export const getNotifications = async () => {
  const res = await fetch(`${BASE_URL}/notifications`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await res.json();
  return data.notifications || [];
};