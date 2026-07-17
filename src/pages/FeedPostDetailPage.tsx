import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Avatar,
  Box,
  Breadcrumbs,
  Chip,
  Divider,
  Grid,
  IconButton,
  Link as MuiLink,
  Skeleton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import { api } from "@/api/client";
import ItemImage from "@/components/common/ItemImage";
import EmptyState from "@/components/common/EmptyState";
import ErrorState from "@/components/common/ErrorState";
import type { FeedPost } from "@/types";
import { useFeedState } from "@/context/FeedContext";
import { useUI } from "@/context/UIContext";
import { formatDate } from "@/utils/format";

export default function FeedPostDetailPage() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState<FeedPost | null | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  const { isLiked, isSaved, toggleLike, toggleSave } = useFeedState();
  const { notify } = useUI();

  useEffect(() => {
    let cancelled = false;
    setError(null);
    setPost(undefined);
    api
      .getFeedPost(id)
      .then((p) => !cancelled && setPost(p ?? null))
      .catch((e) => !cancelled && setError(e.message));
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (error)
    return <ErrorState message={error} onRetry={() => navigate(0)} />;
  if (post === null)
    return (
      <EmptyState
        title="Post not found"
        description="This post may have been removed."
        actionLabel="Back to feed"
        onAction={() => navigate("/feed")}
      />
    );

  const isLoading = post === undefined;
  const liked = post ? isLiked(post.id) : false;
  const saved = post ? isSaved(post.id) : false;

  return (
    <Box>
      <Breadcrumbs sx={{ mb: 2 }}>
        <MuiLink
          component="button"
          underline="hover"
          onClick={() => navigate("/feed")}
          sx={{ display: "inline-flex", alignItems: "center", gap: 0.5 }}
        >
          <ArrowBackIcon fontSize="small" /> Community Feed
        </MuiLink>
        <Typography color="text.primary">
          {isLoading ? "Loading…" : post!.user.name}
        </Typography>
      </Breadcrumbs>

      <Grid container spacing={{ xs: 2, md: 4 }}>
        <Grid item xs={12} md={7}>
          {isLoading ? (
            <Skeleton
              variant="rectangular"
              sx={{ aspectRatio: "1 / 1", borderRadius: 2 }}
            />
          ) : (
            <ItemImage src={post!.image} alt={post!.caption} />
          )}
        </Grid>
        <Grid item xs={12} md={5}>
          {isLoading ? (
            <Stack spacing={1.5}>
              <Skeleton width="60%" height={40} />
              <Skeleton height={80} />
              <Skeleton width="30%" />
            </Stack>
          ) : (
            <Stack spacing={2}>
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Avatar src={post!.user.avatar} />
                <Box>
                  <Typography sx={{ fontWeight: 700 }}>
                    {post!.user.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {post!.user.handle}
                  </Typography>
                </Box>
                <Box sx={{ flexGrow: 1 }} />
                <Chip label={post!.category} size="small" color="primary" />
              </Stack>

              <Typography variant="body1">{post!.caption}</Typography>

              <Typography variant="caption" color="text.secondary">
                Posted on {formatDate(post!.createdAt)}
              </Typography>

              <Divider />

              <Stack direction="row" alignItems="center" spacing={1}>
                <Tooltip title={liked ? "Unlike" : "Like"}>
                  <IconButton
                    onClick={() => {
                      const now = toggleLike(post!.id);
                      if (now) notify("Liked", "success");
                    }}
                    color={liked ? "error" : "default"}
                  >
                    {liked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                  </IconButton>
                </Tooltip>
                <Typography variant="body2">
                  {post!.likes + (liked ? 1 : 0)} likes
                </Typography>

                <IconButton disabled>
                  <ChatBubbleOutlineIcon />
                </IconButton>
                <Typography variant="body2">
                  {post!.comments} comments
                </Typography>

                <Box sx={{ flexGrow: 1 }} />

                <Tooltip title={saved ? "Unsave" : "Save"}>
                  <IconButton
                    onClick={() => {
                      const now = toggleSave(post!.id);
                      notify(now ? "Saved" : "Removed from saved", "info");
                    }}
                    color={saved ? "primary" : "default"}
                  >
                    {saved ? <BookmarkIcon /> : <BookmarkBorderIcon />}
                  </IconButton>
                </Tooltip>
              </Stack>
            </Stack>
          )}
        </Grid>
      </Grid>
    </Box>
  );
}
