import { Close } from "@mui/icons-material";
import { Box, Container, Dialog, DialogTitle, IconButton } from "@mui/material";

type MergeModalProps = {
    is_active: boolean
    setActive: any
}

export default function MergeModal({is_active, setActive}:MergeModalProps){
    return(
        <Dialog open={is_active} onClose={()=>setActive(false)} >
            <Box
                sx={{display: 'flex', justifyContent: "space-between"}}
            >
                <DialogTitle>
                    Merge modal
                </DialogTitle>
                <IconButton onClick={()=>setActive(false)}>
                    <Close/>
                </IconButton>
            </Box>
            <Container>
                
            </Container>
        </Dialog>
    )
}