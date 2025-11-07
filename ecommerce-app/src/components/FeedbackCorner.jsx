// import React from "react";
// import {
//   Box,
//   Typography,
//   Grid,
//   Paper,
//   IconButton,
// } from "@mui/material";
// import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
// import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

// export default function FeedbackCorner() {
//   const feedbacks = [
//     {
//       id: 1,
//       name: "NAME OF THE PERSON",
//       text: "I absolutely love the quality and style of the clothing I purchased from this website. Customer service was outstanding, and I received my order quickly. Highly recommended!",
//     },
//     {
//       id: 2,
//       name: "NAME OF THE PERSON",
//       text: "I absolutely love the quality and style of the clothing I purchased from this website. Customer service was outstanding, and I received my order quickly. Highly recommended!",
//     },
//     {
//       id: 3,
//       name: "NAME OF THE PERSON",
//       text: "I absolutely love the quality and style of the clothing I purchased from this website. Customer service was outstanding, and I received my order quickly. Highly recommended!",
//     },
//   ];

//   return (
//     <Box
//       sx={{
//         bgcolor: "#fff",
//         textAlign: "center",
//         py: { xs: 8, md: 10 },
//         px: { xs: 2, md: 8 },
//       }}
//     >
//       {/* Title */}
//       <Typography
//         variant="h4"
//         sx={{
//           color: "#224F34",
//           fontWeight: 700,
//           fontFamily: "'Playfair Display', serif",
//           mb: 5,
//         }}
//       >
//         Feedback Corner
//       </Typography>

//       {/* Feedback cards */}
//       <Grid
//         container
//         spacing={3}
//         justifyContent="center"
//         alignItems="stretch"
//         sx={{ maxWidth: "1340px", margin: "0 auto" }}
//       >
//         {feedbacks.map((f) => (
//           <Grid item key={f.id} xs={12} sm={6} md={4}>
//             <Paper
//               elevation={0}
//               sx={{
//                 bgcolor: "#C6E5C6",
//                 p: 3,
//                 height: 253,
//                 borderRadius: "4px",
//                 display: "flex",
//                 flexDirection: "column",
//                 justifyContent: "flex-start",
//                 textAlign: "left",
//               }}
//             >
//               <Typography
//                 variant="h4"
//                 sx={{
//                   color: "#224F34",
//                   mb: 1,
//                   lineHeight: 1,
//                   fontWeight: 700,
//                 }}
//               >
//                 “
//               </Typography>

//               <Typography
//                 variant="subtitle1"
//                 sx={{
//                   color: "#224F34",
//                   fontWeight: 700,
//                   mb: 1,
//                   textTransform: "uppercase",
//                   fontSize: "0.95rem",
//                 }}
//               >
//                 {f.name}
//               </Typography>

//               <Typography
//                 variant="body2"
//                 sx={{
//                   color: "#1b1b1b",
//                   fontSize: "0.88rem",
//                   lineHeight: 1.5,
//                 }}
//               >
//                 {f.text}
//               </Typography>
//             </Paper>
//           </Grid>
//         ))}
//       </Grid>

//       {/* Navigation buttons */}
//       <Box
//         sx={{
//           display: "flex",
//           justifyContent: "center",
//           mt: 5,
//           gap: 3,
//         }}
//       >
//         <IconButton
//           sx={{
//             width: 40,
//             height: 40,
//             border: "1px solid #224F34",
//             bgcolor: "#C6E5C6",
//             color: "#224F34",
//             "&:hover": { bgcolor: "#224F34", color: "#fff" },
//           }}
//         >
//           <ArrowBackIosNewIcon fontSize="small" />
//         </IconButton>
//         <IconButton
//           sx={{
//             width: 40,
//             height: 40,
//             border: "1px solid #224F34",
//             bgcolor: "#C6E5C6",
//             color: "#224F34",
//             "&:hover": { bgcolor: "#224F34", color: "#fff" },
//           }}
//         >
//           <ArrowForwardIosIcon fontSize="small" />
//         </IconButton>
//       </Box>
//     </Box>
//   );
// }



import React from 'react';
import { Box, Typography, Grid, Card, CardContent, Icon } from '@mui/material';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
// თუ გსურთ გამოიყენოთ sx prop, როგორც ქვემოთ მოცემულ მაგალითში

// ცალკეული გამოხმაურების ბარათის კომპონენტი
const FeedbackCard = ({ name, feedback, website }) => (
  <Card 
    // sx prop საშუალებას გაძლევთ დაამატოთ მორგებული სტილები,
    // Material UI-ის სისტემის ხელსაწყოების გამოყენებით (მაგ., padding-ის, ფერის, საზღვრის და ა.შ.)
    sx={{ 
      minHeight: 200, // მინიმალური სიმაღლე თანაბარი ბარათებისთვის
      backgroundColor: 'rgba(144, 238, 144, 0.3)', // ღია მწვანე ფონი, როგორც სურათზე
      border: '1px solid #90EE90', // საზღვარი
      borderRadius: 1, // მცირე მომრგვალებული კუთხეები
      boxShadow: 'none', // ჩრდილის მოშორება
      p: 1, // შიდა დაშორება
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

// ძირითადი კომპონენტი
const FeedbackCorner = () => {
  // მონაცემები
  const testimonials = [
    {
      id: 1,
      name: 'NAME OF THE PERSON',
      feedback: 'I Absolutely Love The Quality And Style Of The Clothing I Purchased. Customer Service Was Outstanding, And I Received My Order Quickly. Highly Recommended',
      website: 'Fubu Website',
    },
    {
      id: 2,
      name: 'NAME OF THE PERSON',
      feedback: 'I Absolutely Love The Quality And Style Of The Clothing I Purchased. Customer Service Was Outstanding, And I Received My Order Quickly. Highly Recommended',
      website: 'Fubu Website',
    },
    {
      id: 3,
      name: 'NAME OF THE PERSON',
      feedback: 'I Absolutely Love The Quality And Style Of The Clothing I Purchased. Customer Service Was Outstanding, And I Received My Order Quickly. Highly Recommended',
      website: 'Fubu Website',
    },
  ];

  return (
    <Box 
      sx={{ 
        p: 4, // გარე დაშორება
        textAlign: 'center', // ცენტრალური განლაგება სათაურისთვის
        maxWidth: 1200, // მაქსიმალური სიგანე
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
      <Grid container spacing={3} justifyContent="center">
        {testimonials.map((t) => (
          <Grid item xs={12} sm={6} md={4} key={t.id}>
            {/* xs={12} - პატარა ეკრანზე სრული სიგანე, sm={6} - საშუალოზე 2 სვეტი, md={4} - დიდზე 3 სვეტი */}
            <FeedbackCard {...t} />
          </Grid>
        ))}
      </Grid>
      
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
