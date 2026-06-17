import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded'
import FolderRoundedIcon from '@mui/icons-material/FolderRounded'
import PersonRoundedIcon from '@mui/icons-material/PersonRounded'
import ShieldRoundedIcon from '@mui/icons-material/ShieldRounded'
import {
  Box,
  Card,
  CardContent,
  Chip,
  Container,
  Stack,
  Typography,
} from '@mui/material'
import { Link as RouterLink } from 'react-router-dom'

const portalCards = [
  {
    title: 'Resource Portal',
    owner: 'Marcus Vance',
    description:
      'Log weekly hours, review allocations, and maintain profile skills from one focused dashboard.',
    to: '/resource',
    icon: <PersonRoundedIcon sx={{ color: '#38618c' }} />,
  },
  {
    title: 'Project Manager Portal',
    owner: 'Sarah Jenkins',
    description:
      'Plan allocation percentages, create projects and clients, and process timesheet approvals.',
    to: '/pm',
    icon: <FolderRoundedIcon sx={{ color: '#38618c' }} />,
  },
  {
    title: 'Admin Portal',
    owner: 'Arjun Mehta',
    description:
      'Monitor business KPIs, governance, people operations, and access control metrics.',
    to: '/admin',
    icon: <ShieldRoundedIcon sx={{ color: '#38618c' }} />,
  },
]

function HomePage() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        py: { xs: 6, md: 10 },
        background:
          'radial-gradient(circle at 12% 14%, #ffffff 0%, #f6f5f1 42%, #ebe9e2 100%)',
      }}
    >
      <Container maxWidth="lg">
        <Stack spacing={3} sx={{ mb: 5 }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <DashboardRoundedIcon sx={{ color: 'text.primary' }} />
            <Typography variant="h5" fontWeight={700} letterSpacing={-0.4}>
              Pulse Platform
            </Typography>
          </Stack>
          <Typography
            variant="h3"
            sx={{ fontSize: { xs: '2rem', md: '2.6rem' }, maxWidth: 820 }}
            fontWeight={700}
            letterSpacing={-1}
          >
            Role-based access to the full React + MUI prototype stack
          </Typography>
          <Typography variant="body1" sx={{ maxWidth: 760, color: 'text.secondary' }}>
            Each portal now runs inside one React app with route-based navigation.
            Open any role environment below to continue testing the same workflows.
          </Typography>
        </Stack>

        <Stack spacing={2}>
          {portalCards.map((portal) => (
            <Card
              key={portal.to}
              component={RouterLink}
              to={portal.to}
              sx={{
                textDecoration: 'none',
                border: '1px solid #e7e6e0',
                transition: 'transform .15s ease, border-color .15s ease',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  borderColor: '#d8d7cf',
                },
              }}
            >
              <CardContent>
                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  justifyContent="space-between"
                  alignItems={{ xs: 'flex-start', sm: 'center' }}
                  spacing={2}
                >
                  <Stack spacing={1.2}>
                    <Stack direction="row" spacing={1.2} alignItems="center">
                      {portal.icon}
                      <Typography variant="h6" fontWeight={700}>
                        {portal.title}
                      </Typography>
                    </Stack>
                    <Typography variant="body2" color="text.secondary">
                      {portal.description}
                    </Typography>
                    <Chip
                      label={`Default account: ${portal.owner}`}
                      size="small"
                      sx={{
                        width: 'fit-content',
                        bgcolor: '#edf1f6',
                        color: '#38618c',
                        fontWeight: 600,
                      }}
                    />
                  </Stack>

                  <Stack direction="row" alignItems="center" spacing={0.5}>
                    <Typography fontWeight={600} color="primary.main">
                      Open portal
                    </Typography>
                    <ArrowForwardRoundedIcon color="primary" fontSize="small" />
                  </Stack>
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Stack>
      </Container>
    </Box>
  )
}

export default HomePage
