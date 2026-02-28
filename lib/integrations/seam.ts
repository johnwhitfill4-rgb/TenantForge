import axios from "axios";

export async function createDigitalKey(phoneNumber: string) {
  const { data } = await axios.post(
    "https://connect.getseam.com/devices/unlock_door/create_access_code",
    { phone_number: phoneNumber, starts_at: new Date().toISOString() },
    { headers: { Authorization: `Bearer ${process.env.SEAM_API_KEY}` } }
  );
  return data;
}
