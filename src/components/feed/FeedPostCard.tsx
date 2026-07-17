import {
  Avatar,
  Box,
  Card,
  CardActionArea,
  Chip,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import { useNavigate } from "react-router-dom";
import type { FeedPost } from "@/types";
import ItemImage from "@/components/common/ItemImage";
import { useFeedState } from "@/context/FeedContext";
import { useUI } from "@/context/UIContext";
import { timeAgo } from "@/utils/format";

interface Props {
  post: FeedPost;
}

export default function FeedPostCard({ post }: Props) {
  const navigate = useNavigate();
  const { isLiked, isSaved, toggleLike, toggleSave } = useFeedState();
  const { notify } = useUI();

  const liked = isLiked(post.id);
  const saved = isSaved(post.id);

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nowLiked = toggleLike(post.id);
    if (nowLiked) notify("Liked", "success");
  };
  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nowSaved = toggleSave(post.id);
    notify(nowSaved ? "Saved to your posts" : "Removed from saved", "info");
  };

  const totalLikes = post.likes + (liked ? 1 : 0);

  return (
    <Card variant="outlined" sx={{ height: "100%", overflow: "hidden" }}>
      <CardActionArea onClick={() => navigate(`/feed/${post.id}`)}>
        <Stack
          direction="row"
          spacing={1.25}
          alignItems="center"
          sx={{ p: 1.5 }}
        >
          {/* gradient ring around avatar */}
          <Box
            sx={(t) => ({
              p: "2px",
              borderRadius: "50%",
              background: t.gradient.brand,
            })}
          >
            <Avatar
              src={post.user.avatar}
              alt={post.user.name}
              sx={{
                width: 40,
                height: 40,
                border: (t) => `2px solid ${t.palette.background.paper}`,
              }}
            />
          </Box>
          <Box sx={{ minWidth: 0, flex: 1 }}>
            <Typography variant="subtitle2" noWrap sx={{ fontWeight: 700 }}>
              {post.user.name}
            </Typography>
            <Typography variant="caption" color="text.secondary" noWrap>
              {post.user.handle} · {timeAgo(post.createdAt)}
            </Typography>
          </Box>
          <Chip
            label={post.category}
            size="small"
            sx={(t) => ({
              background: t.gradient.brandSoft,
              color: "primary.main",
              fontWeight: 700,
              height: 24,
            })}
          />
        </Stack>
        <Box sx={{ position: "relative" }}>
          <ItemImage src={post.image} alt={post.caption} radius={0} />
        </Box>
        <Box sx={{ px: 2, pt: 1.25 }}>
          <Typography
            variant="body2"
            sx={{
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              minHeight: 40,
            }}
          >
            {post.caption}
          </Typography>
        </Box>
      </CardActionArea>

      <Stack
        direction="row"
        alignItems="center"
        spacing={0.5}
        sx={{ px: 1, pb: 1.25 }}
      >
        <Tooltip title={liked ? "Unlike" : "Like"}>
          <IconButton
            onClick={handleLike}
            color={liked ? "error" : "default"}
            aria-label="Like"
            size="small"
            sx={{
              transition: "transform .15s ease",
              "&:active": { transform: "scale(1.2)" },
            }}
          >
            {liked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
          </IconButton>
        </Tooltip>
        <Typography variant="caption" sx={{ fontWeight: 600 }}>
          {totalLikes}
        </Typography>

        <IconButton disabled aria-label="Comments" size="small">
          <ChatBubbleOutlineIcon />
        </IconButton>
        <Typography variant="caption" sx={{ fontWeight: 600 }}>
          {post.comments}
        </Typography>

        <Box sx={{ flexGrow: 1 }} />

        <Tooltip title={saved ? "Unsave" : "Save post"}>
          <IconButton
            onClick={handleSave}
            color={saved ? "primary" : "default"}
            aria-label="Save post"
            size="small"
          >
            {saved ? <BookmarkIcon /> : <BookmarkBorderIcon />}
          </IconButton>
        </Tooltip>
      </Stack>
    </Card>
  );
}
