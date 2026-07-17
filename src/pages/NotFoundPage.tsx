import { useNavigate } from "react-router-dom";
import EmptyState from "@/components/common/EmptyState";
import ExploreOutlinedIcon from "@mui/icons-material/ExploreOutlined";

export default function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <EmptyState
      icon={<ExploreOutlinedIcon />}
      title="Page not found"
      description="The page you were looking for doesn't exist."
      actionLabel="Go to Marketplace"
      onAction={() => navigate("/marketplace")}
    />
  );
}
