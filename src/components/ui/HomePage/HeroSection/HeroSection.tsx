import { Box, Button, Stack, Typography } from "@mui/material";
import Image from "next/image";
import NextLink from "next/link";
import Hero from "@/assets/images/hero-bg.jpeg";
import { getAllButtons } from "@/service/eventButon";
import { TButton } from "@/types/eventButton";

export const dynamic = "force-dynamic";

const getActiveButton = async (): Promise<TButton | null> => {
  try {
    const res = await getAllButtons();
    const data = res?.data;
    const list: TButton[] = Array.isArray(data) ? data : data ? [data] : [];
    return list.find((btn) => btn.buttonStatus === "active") ?? null;
  } catch (error) {
    console.error("Event button fetch failed:", error);
    return null;
  }
};

const HeroSection = async () => {
  const activeButton = await getActiveButton();

  return (
    <Box position="relative" sx={{ minHeight: "100svh", overflow: "hidden" }}>
      <Image
        src={Hero}
        alt="blogbanner"
        priority
        fill
        style={{ objectFit: "cover" }}
      />

      <Box
        sx={{
          position: "absolute",
          inset: 0,
          bgcolor: "rgba(0, 0, 0, 0.7)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          py: { xs: 10, md: 0 },
          px: 2,
        }}
      >
        <Box
          sx={{
            textAlign: { xs: "center", md: "start" },
            width: "100%",
            maxWidth: { md: "1200px" },
            pl: { md: "8%" },
          }}
        >
          <Typography
            variant="h3"
            color="white"
            fontWeight={700}
            mb={2}
            sx={{ fontSize: { xs: "1.5rem", md: "2.5rem" } }}
          >
            Al Arafat Foundation
          </Typography>

          <Typography
            variant="h5"
            color="white"
            fontWeight={700}
            mb={3}
            sx={{ fontSize: { xs: "1rem", md: "1.5rem" } }}
          >
            Rohingya Community Humanitarian Society
          </Typography>

          <Typography
            variant="h6"
            fontSize=".9rem"
            color="#F7F8FA"
            lineHeight={1.6}
            sx={{
              width: { xs: "100%", md: "60%" },
              mx: { xs: "auto", md: 0 },
            }}
          >
            Al-Arafat Foundation is a non-political, non-profit charitable
            organization dedicated to human welfare. Established in 2022, the
            foundation was co-founded by Hafez Mohammad Noor and Serajul Hoque
            Abrar. <br />
            <Box
              component="span"
              fontStyle="italic"
              color="#EEB84C"
              fontWeight={600}
            >
              Let&apos;s Transform the World with the Power of Humanity
            </Box>
          </Typography>

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            mt={3}
            alignItems="center"
            justifyContent={{ xs: "center", md: "flex-start" }}
          >
            <Button
              variant="contained"
              color="success"
              component={NextLink}
              href="/blogs"
              sx={{ minWidth: 180 }}
            >
              Read More
            </Button>

            {activeButton ? (
              <Button
                variant="contained"
                component={NextLink}
                href={activeButton.buttonLink}
                sx={{
                  minWidth: 180,
                  bgcolor: "#EEB84C",
                  color: "#000",
                  fontWeight: "bold",
                  "&:hover": { bgcolor: "#d9a53f" },
                }}
              >
                {activeButton.buttonName}
              </Button>
            ) : (
              <Button
                variant="outlined"
                component={NextLink}
                href="/activities"
                sx={{
                  minWidth: 180,
                  color: "white",
                  borderColor: "white",
                  fontWeight: "bold",
                }}
              >
                Activities
              </Button>
            )}
          </Stack>
        </Box>
      </Box>
    </Box>
  );
};

export default HeroSection;
