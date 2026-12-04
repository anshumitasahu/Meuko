import Box from '@mui/material/Box';
import { LineChart } from '@mui/x-charts/LineChart';
// import { useGetCustomersQuery } from '../../page/Customer';
// import { useGetDistributorsQuery } from '../../page/Distributors';

// const { data: customerResponse } = useGetCustomersQuery();
// const { data: distibutorResponse } = useGetDistributorsQuery();

// const distributors = distibutorResponse?.data ?? [];
// const customers = customerResponse?.data ?? [];

const margin = { right: 24 };
const uData = [10, 20, 30, 40, 20, 10, 4, 23, 24, 12, 50, 42]
const pData = [2, 4, 5, 8, 21, 14, 1, 3, 0 , 12, 7, 10]
const xLabels = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sept",
    "Oct",
    "Nov",
    "Dec"
];

export default function SimpleLineChart() {
    return (
        <Box sx={{ width: '100%', height: 300 }}>
            <LineChart
                series={[
                    { data: pData, label: 'distributors' },
                    { data: uData, label: 'customers' },
                ]}
                xAxis={[{ scaleType: 'point', data: xLabels, height: 28 }]}
                yAxis={[{ width: 100 }]}
                margin={margin}
            />
        </Box>
    );
}