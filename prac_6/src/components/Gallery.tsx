import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import cars from "../data";

const imgData = [cars[8], cars[9], cars[10], cars[11]];

function Gallery() {
    return (
        <Container maxWidth="lg">
            <Grid container spacing={0} sx={{ display: 'flex', flexDirection: 'column' }}>
                <Grid container spacing={0}>
                    <Grid size={{ xs: 12, md: 8 }}>
                        <Box
                            component="img"
                            src={imgData[0].img}
                            sx={{
                                width: '100%',
                                display: 'block',
                                marginTop:'10px'
                            }}
                        />
                    </Grid>
                    <Grid size={{ xs: 12, md: 4 }}>
                        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                            <Box
                                component="img"
                                src={imgData[1].img}
                                sx={{
                                    width: '100%',
                                    height: 228,
                                    marginTop:'10px'
                                }}
                            />
                            <Box
                                component="img"
                                src={imgData[2].img}
                                sx={{
                                    width: '100%',
                                    height: 229,
                                   
                                }}
                            />
                        </Box>
                    </Grid>
                </Grid>
                <Grid>
                    <Box
                        component="img"
                        src={imgData[3].img}
                        sx={{
                            width: '99.999%',
                            height: 300,
                            display: 'block',
                            marginBottom:'10px'
                        }}
                    />
                </Grid>
            </Grid>
        </Container>
    );
}

export default Gallery;