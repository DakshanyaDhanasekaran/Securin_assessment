import React from "react";
import {
  Card,
  CardContent,
  Typography,
  CardActions,
  Button,
  Chip,
  Stack,
  Rating,
  Box
} from "@mui/material";

const CardItem = ({
  title,
  description,
  cuisine,
  difficulty,
  prepTime,
  rating
}) => {
  return (
    <Card
  sx={{
    height: "100%",
    borderRadius: 4,
    background: "linear-gradient(145deg, #ffffff, #f0f0ff)",
    transition: "0.4s",
    "&:hover": {
      transform: "scale(1.05)",
      boxShadow: "0 15px 30px rgba(0,0,0,0.2)"
    }
  }}
>

      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          {title}
        </Typography>

        <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
          <Chip
            label={cuisine}
            size="small"
            color="primary"
            variant="outlined"
          />
          <Chip
            label={difficulty}
            size="small"
            color="secondary"
            variant="outlined"
          />
        </Stack>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 2 }}
        >
          {description?.length > 120
            ? description.slice(0, 120) + "..."
            : description}
        </Typography>

        <Box sx={{ mb: 1 }}>
          <Typography variant="body2">
            ⏱ Prep Time: {prepTime} mins
          </Typography>
        </Box>

        <Rating
          value={rating}
          precision={0.5}
          readOnly
          sx={{ mt: 1 }}
        />
      </CardContent>

      <CardActions sx={{ padding: 2 }}>
        <Button
          fullWidth
          variant="contained"
          sx={{
            borderRadius: 3,
            textTransform: "none"
          }}
        >
          View Recipe
        </Button>
      </CardActions>
    </Card>
  );
};

export default CardItem;
