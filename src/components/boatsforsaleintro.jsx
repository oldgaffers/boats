import React from 'react';
import Typography from '@mui/material/Typography';

export default function BoatsForSaleIntro() {
    return (
        <>
            <Typography variant="body1">
                We have lots listed for sale!
                Filter the list using the options below,
                and then click the 'More' button to see all the pictures and information
                we have for that boat.</Typography>
            <Typography variant="body1">
            Interested in a boat? Use the contact button and your message will reach the owner.</Typography>
            <Typography variant="body1">
                Click the check box on the bottom right of one or more boats and then turn on the 'Only My Marked Boats' switch to see your short-list.
                Save this list to a personal fleet so you can come back later.
            </Typography>
            <Typography variant="body1">
                Members can use the register to advertise their boat for sale. The
                first step is to make sure the boat is on the register and that our records have you as the owner. Search for it on the main Browse the Register page. If you turn the Only My Boats switch on and your boat is not showing, turn it off and filter by name. if your boat still doesn't show then you can use the Add Boat button. If your boat is on the register, you can claim it by clicking the More button and then the I Have Edits button. once we know you are the owner, the same button will let you put the boat for sale.</Typography>
        </>
    );
}