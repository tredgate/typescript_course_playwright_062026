import { test } from "@playwright/test";

test("GET Request", async ({ request }) => {
  await request.get("https://tegb-backend-877a0b063d29.herokuapp.com/train");
});

test("POST Request with Body", async ({ request }) => {
  await request.post(
    "https://tegb-backend-877a0b063d29.herokuapp.com/train/body",
    {
      headers: {
        "Content-Type": "application/json",
      },
      data: {
        stringProperty: "TTT",
        numberProperty: 1455614,
        booleanProperty: true,
      },
    },
  );
});
