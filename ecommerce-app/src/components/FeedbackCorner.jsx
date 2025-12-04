import React from 'react';
import { Box, Typography, Grid, Card, CardContent, Icon } from '@mui/material';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
// თუ გსურთ გამოიყენოთ sx prop, როგორც ქვემოთ მოცემულ მაგალითში

// ცალკეული გამოხმაურების ბარათის კომპონენტი
const FeedbackCard = ({ name, feedback, website }) => (
  <Card 
    sx={{ 
      minHeight: 200, // მინიმალური სიმაღლე თანაბარი ბარათებისთვის
      backgroundColor: 'rgba(144, 238, 144, 0.3)', // ღია მწვანე ფონი, როგორც სურათზე
      border: '1px solid #90EE90', 
      borderRadius: 1, 
      boxShadow: 'none', 
      p: 1, 
    }}
  >
    <CardContent>
      {/* ბრჭყალის ხატულა */}
      <Box sx={{ color: 'green.700', mb: 1 }}> 
        <FormatQuoteIcon sx={{ fontSize: 30 }} />
      </Box>

      {/* მომხმარებლის სახელი */}
      <Typography 
        variant="subtitle1" 
        fontWeight="bold" 
        color="text.primary" 
        sx={{ textTransform: 'uppercase', mb: 1 }}
      >
        {name}
      </Typography>

      {/* გამოხმაურების ტექსტი */} 
      <Typography variant="body2" color="text.secondary">
        {feedback}
      </Typography>
      
      {/* ვებსაიტის/წყაროს ინფორმაცია */}
      <Typography variant="caption" color="text.secondary" mt={1} component="div">
         Clothing Purchased At: <span style={{ fontWeight: 'bold', color: 'green' }}>{website}</span>
      </Typography>
    </CardContent>
  </Card>
);

// for git changes
// ძირითადი კომპონენტი
const FeedbackCorner = () => {
  // მონაცემები
  const testimonials = [
    {
      id: 1,
      name: 'Nato',
      feedback: 'I Absolutely Love The Quality And Style Of The Clothing I Purchased. Customer Service Was Outstanding, And I Received My Order Quickly. Highly Recommended',
      website: 'Fubu Website',
    },
    {
      id: 2,
      name: 'Nina',
      feedback: 'I Absolutely Love The Quality And Style Of The Clothing I Purchased. Customer Service Was Outstanding, And I Received My Order Quickly. Highly Recommended',
      website: 'Fubu Website',
    },
    {
      id: 3,
      name: 'Keta',
      feedback: 'I Absolutely Love The Quality And Style Of The Clothing I Purchased. Customer Service Was Outstanding, And I Received My Order Quickly. Highly Recommended',
      website: 'Fubu Website',
    },
  ];

  return (
    <Box 
      sx={{ 
        p: 4, // გარე დაშორება
        textAlign: 'center', // ცენტრალური განლაგება სათაურისთვის
        maxWidth: 1300, // მაქსიმალური სიგანე
        mx: 'auto' // ცენტრში განლაგება
      }}
    >
      {/* სათაური */}
      <Typography 
        variant="h4" 
        component="h2" 
        fontWeight="bold" 
        sx={{ color: '#38761d', mb: 5 }} // მუქი მწვანე ფერი
      >
        Feedback Corner
      </Typography>

      {/* გამოხმაურებების განლაგება Grid-ის გამოყენებით */}
     <Box
  sx={{
    display: "flex",
    flexDirection: "row",
    gap: 2,
    overflowX: { xs: "auto", md: "visible" },   // მცირე ეკრანზე ჰორიზონტალურად გადასქროლება
  
    paddingBottom: 2,
  }}
>
  {testimonials.map((t, index) => (
    <Box key={t.id} sx={{ 
      // პატარა ეკრანზე: მხოლოდ პირველი ბარათი გამოჩნდეს და 100% სიგანე ქონდეს
        display: {
          xs: index === 0 ? "block" : "none", // xs-ზე ვნახულობთ index-ს
          sm: index < 2 ? "block" : "none",// sm-დან ზემოთ ყველა ბარათი ჩანდეს
          md: "block", 
        },
        minWidth: { xs: "100%", sm: 250 },
       }}>
      <FeedbackCard {...t} />
    </Box>
  ))}
</Box>
      
      {/* ნავიგაციის ღილაკები, როგორც დიზაინზეა ნაჩვენები */}
      <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center', gap: 2 }}>
        {/* მარცხენა ისრის ღილაკი */}
        <Box 
          sx={{ 
            width: 40, height: 40, 
            display: 'flex', alignItems: 'center', justifyContent: 'center', 
            borderRadius: '50%', border: '1px solid #ccc', 
            cursor: 'pointer', color: '#ccc' 
          }}
        >
          &lt;
        </Box>
        {/* მარჯვენა ისრის ღილაკი */}
        <Box 
          sx={{ 
            width: 40, height: 40, 
            display: 'flex', alignItems: 'center', justifyContent: 'center', 
            borderRadius: '50%', border: '1px solid green', 
            backgroundColor: 'lightgreen', color: 'green', 
            cursor: 'pointer' 
          }}
        >
          &gt;
        </Box>
      </Box>
    </Box>
  );
};

export default FeedbackCorner;
