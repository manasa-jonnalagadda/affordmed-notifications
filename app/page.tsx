"use client";

import { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import {
  Container,
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Alert,
  Stack,
  Pagination,
  TextField,
  Paper,
} from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import EventIcon from "@mui/icons-material/Event";
import WorkIcon from "@mui/icons-material/Work";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import LinkIcon from "@mui/icons-material/Link";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";

type Notification = {
  ID: string;
  Type: string;
  Message: string;
  Timestamp: string;
  viewed?: boolean;
};

// Dark theme for Material UI
const darkTheme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#0f172a",
      paper: "#1e293b",
    },
    primary: {
      main: "#60a5fa",
    },
    secondary: {
      main: "#34d399",
    },
  },
  typography: {
    fontFamily: "'Segoe UI', 'Helvetica Neue', sans-serif",
  },
});

const getIcon = (type: string) => {
  const iconProps = { sx: { mr: 1 } };
  switch (type) {
    case "Event":
      return <EventIcon {...iconProps} />;
    case "Placement":
      return <WorkIcon {...iconProps} />;
    case "Result":
      return <CheckCircleIcon {...iconProps} />;
    case "External":
      return <LinkIcon {...iconProps} />;
    default:
      return <NotificationsActiveIcon {...iconProps} />;
  }
};

const getTypeColor = (type: string) => {
  const colors: Record<string, any> = {
    Event: "info",
    Placement: "success",
    Result: "warning",
    External: "secondary",
  };
  return (colors[type] || "default") as any;
};

export default function Home() {
  const searchParams = useSearchParams();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(() => {
    const p = parseInt(searchParams.get("page") || "1");
    return isNaN(p) ? 1 : p;
  });
  const [limit, setLimit] = useState(() => {
    const l = parseInt(searchParams.get("limit") || "10");
    return isNaN(l) ? 10 : l;
  });
  const [notificationType, setNotificationType] = useState(
    searchParams.get("notification_type") || "All"
  );
  const [viewedMap, setViewedMap] = useState<{ [key: string]: boolean }>({});

  // Fetch notifications with query parameters
  const fetchNotifications = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams({
        limit: limit.toString(),
        page: page.toString(),
        ...(notificationType !== "All" && { notification_type: notificationType }),
      });

      const res = await fetch(`/api/notifications?${params.toString()}`);
      const data = await res.json();

      if (!res.ok) {
        setError("Error fetching notifications");
        return;
      }

      setNotifications(data.notifications || []);
      setError("");
    } catch (err) {
      setError("Something went wrong");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [page, limit, notificationType]);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  // Sort notifications by timestamp (newest first)
  const sorted = [...notifications].sort(
    (a, b) => new Date(b.Timestamp).getTime() - new Date(a.Timestamp).getTime()
  );

  // Mark notification as viewed
  const markAsViewed = (id: string) => {
    setViewedMap((prev) => ({
      ...prev,
      [id]: true,
    }));
  };

  const handleFilterChange = (type: string) => {
    setNotificationType(type);
    setPage(1);
  };

  const handlePageChange = (event: any, value: number) => {
    setPage(value);
  };

  const handleLimitChange = (event: any) => {
    setLimit(parseInt(event.target.value));
    setPage(1);
  };

  const newCount = sorted.filter((n) => !viewedMap[n.ID]).length;

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Box
        sx={{
          background: "linear-gradient(135deg, #0f172a 0%, #1a1f3a 100%)",
          minHeight: "100vh",
          py: 4,
        }}
      >
        <Container maxWidth="lg">
          {/* Header */}
          <Box sx={{ mb: 4 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
              <NotificationsActiveIcon sx={{ fontSize: 36, color: "primary.main" }} />
              <Typography variant="h4" sx={{ fontWeight: 700, color: "primary.main" }}>
                Notifications
              </Typography>
            </Box>
            <Typography variant="body2" color="textSecondary">
              {newCount} new • {sorted.length} total
            </Typography>
          </Box>

          {/* Filter Buttons */}
          <Box sx={{ mb: 3, display: "flex", gap: 1.5, flexWrap: "wrap" }}>
            {["All", "Event", "Placement", "Result"].map((type) => (
              <Button
                key={type}
                onClick={() => handleFilterChange(type)}
                variant={notificationType === type ? "contained" : "outlined"}
                sx={{
                  borderRadius: "8px",
                  textTransform: "none",
                  fontWeight: 600,
                }}
              >
                {type}
              </Button>
            ))}
          </Box>

          {/* Limit & Page Info */}
          <Paper
            sx={{
              p: 2,
              mb: 3,
              background: "rgba(30, 41, 59, 0.5)",
              display: "flex",
              gap: 2,
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            <TextField
              label="Items per page"
              type="number"
              value={isNaN(limit) ? 10 : limit}
              onChange={handleLimitChange}
              slotProps={{ htmlInput: { min: 1, max: 50 } }}
              size="small"
              sx={{ width: 120 }}
            />
            <Typography variant="body2" color="textSecondary">
              Page {isNaN(page) ? 1 : page} • Showing {Math.min(isNaN(limit) ? 10 : limit, sorted.length)} of {sorted.length}
            </Typography>
          </Paper>

          {/* Error State */}
          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              ⚠️ {error}
            </Alert>
          )}

          {/* Loading State */}
          {loading && (
            <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
              <CircularProgress />
            </Box>
          )}

          {/* Empty State */}
          {!loading && sorted.length === 0 && !error && (
            <Card sx={{ textAlign: "center", py: 6 }}>
              <Typography color="textSecondary" variant="body1">
                No notifications found 🚫
              </Typography>
            </Card>
          )}

          {/* Notifications List */}
          {!loading && sorted.length > 0 && (
            <Stack spacing={2}>
              {sorted.map((n) => {
                const isNew = !viewedMap[n.ID];
                return (
                  <Card
                    key={n.ID}
                    onClick={() => markAsViewed(n.ID)}
                    sx={{
                      background: isNew
                        ? "linear-gradient(135deg, rgba(96, 165, 250, 0.1), rgba(52, 211, 153, 0.05))"
                        : "rgba(30, 41, 59, 0.8)",
                      border: isNew ? "2px solid rgba(96, 165, 250, 0.3)" : "1px solid rgba(96, 165, 250, 0.1)",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                      "&:hover": {
                        transform: "translateY(-4px)",
                        boxShadow: "0 12px 24px rgba(96, 165, 250, 0.2)",
                      },
                    }}
                  >
                    <CardContent>
                      <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}>
                        <Box sx={{ display: "flex", alignItems: "center", flex: 1 }}>
                          {getIcon(n.Type)}
                          <Box sx={{ flex: 1 }}>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                              <Chip
                                label={n.Type}
                                size="small"
                                color={getTypeColor(n.Type)}
                                variant="outlined"
                              />
                              {isNew && (
                                <Chip
                                  label="NEW"
                                  size="small"
                                  color="primary"
                                  variant="filled"
                                  sx={{ fontWeight: 700 }}
                                />
                              )}
                            </Box>
                            <Typography
                              variant="body1"
                              sx={{
                                fontWeight: 600,
                                mb: 1,
                                color: isNew ? "#f1f5f9" : "#cbd5e1",
                              }}
                            >
                              {n.Message}
                            </Typography>
                            <Typography variant="caption" color="textSecondary">
                              🕐{" "}
                              {new Date(n.Timestamp).toLocaleString("en-US", {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>
                );
              })}

              {/* Pagination */}
              <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
                <Pagination
                  count={Math.ceil(notifications.length / (isNaN(limit) ? 10 : limit))}
                  page={isNaN(page) ? 1 : page}
                  onChange={handlePageChange}
                  color="primary"
                />
              </Box>
            </Stack>
          )}
        </Container>
      </Box>
    </ThemeProvider>
  );
}