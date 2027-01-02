import { NextRequest, NextResponse } from 'next/server';
import { DESTINATIONS, INITIAL_PACKAGES } from '@/lib/catalog';

const SESSION_COOKIE = 'hhh_demo_session';

interface DemoUser {
  id: string;
  email: string;
  fullName: string;
  phone: string;
  roles: string[];
}

interface DemoLead {
  id: string;
  referenceNo: string;
  name: string;
  email: string;
  whatsappNumber: string;
  destinationText: string;
  adults: number;
  children: number;
  accommodationType: string;
  status: string;
  createdAt: string;
}

interface DemoBooking {
  id: string;
  bookingRef: string;
  bookingType: string;
  destinationName: string;
  customerEmail: string;
  customer: { fullName: string };
  assignedEmployee: { fullName: string } | null;
  paymentOrders: Array<{
    id: string;
    gateway: string;
    gatewayOrderId: string | null;
    amountPaise: number;
    status: string;
  }>;
  supplierReservations: Array<{
    id: string;
    supplierName: string;
    confirmationRef: string;
  }>;
  status: string;
  totalAmountPaise: number;
  paidAmountPaise: number;
  balanceAmountPaise: number;
  createdAt: string;
}

interface DemoAuditLog {
  id: string;
  action: string;
  resource: string;
  createdAt: string;
  user: { email: string } | null;
}

const g = globalThis as typeof globalThis & {
  __hhhDemoStore?: {
    users: DemoUser[];
    leads: DemoLead[];
    bookings: DemoBooking[];
    auditLogs: DemoAuditLog[];
    seq: number;
  };
};

function getStore() {
  if (
    !g.__hhhDemoStore ||
    g.__hhhDemoStore.bookings.some((b) => !Array.isArray(b.paymentOrders) || !Array.isArray(b.supplierReservations))
  ) {
    const now = Date.now();
    g.__hhhDemoStore = {
      seq: 4,
      users: [
        {
          id: 'emp-admin-1',
          email: 'admin@hariholidayhome.local',
          fullName: 'Demo Super Admin',
          phone: '+91 9800000001',
          roles: ['SUPER_ADMIN'],
        },
        {
          id: 'emp-agent-1',
          email: 'agent@hariholidayhome.local',
          fullName: 'Demo Travel Consultant',
          phone: '+91 9800000002',
          roles: ['TRAVEL_CONSULTANT'],
        },
        {
          id: 'cust-1',
          email: 'customer@hariholidayhome.local',
          fullName: 'Demo Traveller',
          phone: '+91 9800000003',
          roles: ['CUSTOMER'],
        },
      ],
      leads: [
        {
          id: 'lead-1',
          referenceNo: 'HHH-2027-000001',
          name: 'Aarav Mehta (Sample)',
          email: 'customer@hariholidayhome.local',
          whatsappNumber: '+91 9800000003',
          destinationText: 'Goa',
          adults: 2,
          children: 1,
          accommodationType: 'RESORT',
          status: 'QUOTE_SENT',
          createdAt: new Date(now - 1000 * 60 * 60 * 36).toISOString(),
        },
        {
          id: 'lead-2',
          referenceNo: 'HHH-2027-000002',
          name: 'Priya Nair (Sample)',
          email: 'priya.sample@example.local',
          whatsappNumber: '+91 9800000011',
          destinationText: 'Kerala',
          adults: 4,
          children: 0,
          accommodationType: 'HOTEL',
          status: 'NEW_ENQUIRY',
          createdAt: new Date(now - 1000 * 60 * 60 * 12).toISOString(),
        },
        {
          id: 'lead-3',
          referenceNo: 'HHH-2027-000003',
          name: 'Rohan Sharma (Sample)',
          email: 'rohan.sample@example.local',
          whatsappNumber: '+91 9800000012',
          destinationText: 'Maldives',
          adults: 2,
          children: 0,
          accommodationType: 'VILLA',
          status: 'CONTACTED',
          createdAt: new Date(now - 1000 * 60 * 60 * 4).toISOString(),
        },
      ],
      bookings: [
        {
          id: 'bk-1',
          bookingRef: 'HHH-BK-2027-001',
          bookingType: 'PACKAGE',
          destinationName: 'Kerala',
          customerEmail: 'customer@hariholidayhome.local',
          customer: { fullName: 'Aarav Mehta (Sample)' },
          assignedEmployee: { fullName: 'Demo Travel Consultant' },
          paymentOrders: [],
          supplierReservations: [
            { id: 'sr-1', supplierName: 'Kerala Houseboat Co.', confirmationRef: 'KHB-4421' },
          ],
          status: 'BOOKING_CONFIRMED',
          totalAmountPaise: 9500000,
          paidAmountPaise: 9500000,
          balanceAmountPaise: 0,
          createdAt: new Date(now - 1000 * 60 * 60 * 72).toISOString(),
        },
        {
          id: 'bk-2',
          bookingRef: 'HHH-BK-2027-002',
          bookingType: 'VILLA',
          destinationName: 'Panchgani',
          customerEmail: 'priya.sample@example.local',
          customer: { fullName: 'Priya Nair (Sample)' },
          assignedEmployee: { fullName: 'Demo Travel Consultant' },
          paymentOrders: [
            {
              id: 'po-1',
              gateway: 'MANUAL_UPI',
              gatewayOrderId: 'UTR-78451290',
              amountPaise: 2200000,
              status: 'PENDING_VERIFICATION',
            },
          ],
          supplierReservations: [],
          status: 'PAYMENT_VERIFIED',
          totalAmountPaise: 4200000,
          paidAmountPaise: 2000000,
          balanceAmountPaise: 2200000,
          createdAt: new Date(now - 1000 * 60 * 60 * 24).toISOString(),
        },
        {
          id: 'bk-3',
          bookingRef: 'HHH-BK-2027-003',
          bookingType: 'CRUISE',
          destinationName: 'Cordelia Cruises',
          customerEmail: 'rohan.sample@example.local',
          customer: { fullName: 'Rohan Sharma (Sample)' },
          assignedEmployee: null,
          paymentOrders: [],
          supplierReservations: [],
          status: 'AWAITING_PAYMENT',
          totalAmountPaise: 6800000,
          paidAmountPaise: 1500000,
          balanceAmountPaise: 5300000,
          createdAt: new Date(now - 1000 * 60 * 60 * 6).toISOString(),
        },
      ],
      auditLogs: [
        {
          id: 'log-1',
          action: 'DEMO_MODE_READY',
          resource: 'System',
          createdAt: new Date(now - 1000 * 60 * 60 * 48).toISOString(),
          user: null,
        },
        {
          id: 'log-2',
          action: 'BOOKING_CONFIRMED',
          resource: 'HHH-BK-2027-001',
          createdAt: new Date(now - 1000 * 60 * 60 * 24).toISOString(),
          user: { email: 'admin@hariholidayhome.local' },
        },
        {
          id: 'log-3',
          action: 'ENQUIRY_CREATED',
          resource: 'HHH-2027-000003',
          createdAt: new Date(now - 1000 * 60 * 60 * 4).toISOString(),
          user: { email: 'rohan.sample@example.local' },
        },
      ],
    };
  }
  return g.__hhhDemoStore;
}

function getSessionUser(req: NextRequest): DemoUser | null {
  const email = req.cookies.get(SESSION_COOKIE)?.value;
  if (!email) return null;
  const store = getStore();
  return store.users.find((u) => u.email.toLowerCase() === decodeURIComponent(email).toLowerCase()) || null;
}

function buildAdminOverview() {
  const store = getStore();
  const grossBookingValuePaise = store.bookings.reduce((s, b) => s + b.totalAmountPaise, 0);
  const collectedPaymentsPaise = store.bookings.reduce((s, b) => s + b.paidAmountPaise, 0);
  const outstandingBalancesPaise = store.bookings.reduce((s, b) => s + b.balanceAmountPaise, 0);

  return {
    demoMode: true,
    counts: {
      totalLeads: store.leads.length,
      totalCustomers: store.users.filter((u) => u.roles.includes('CUSTOMER')).length,
      totalEmployees: store.users.filter((u) => !u.roles.includes('CUSTOMER')).length,
      totalDestinations: DESTINATIONS.length,
      totalPackages: INITIAL_PACKAGES.length,
      totalProperties: 1,
      totalBookings: store.bookings.length,
      confirmedBookings: store.bookings.filter((b) => b.status === 'BOOKING_CONFIRMED').length,
    },
    financials: {
      grossBookingValuePaise,
      collectedPaymentsPaise,
      outstandingBalancesPaise,
    },
    recentLogs: store.auditLogs.slice(0, 12),
  };
}

export async function GET(req: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  const { path } = await context.params;
  const route = path.join('/');
  const store = getStore();
  const user = getSessionUser(req);

  if (route === 'public/social-posts') {
    return NextResponse.json([]);
  }

  if (route === 'auth/me') {
    if (!user) return NextResponse.json({ message: 'Not authenticated' }, { status: 401 });
    return NextResponse.json({ user });
  }

  if (route === 'admin/overview') {
    return NextResponse.json(buildAdminOverview());
  }

  if (route === 'admin/audit-logs') {
    return NextResponse.json(store.auditLogs);
  }

  if (route === 'admin/bookings') {
    return NextResponse.json(store.bookings);
  }

  if (route === 'admin/employees') {
    return NextResponse.json(
      store.users
        .filter((u) => !u.roles.includes('CUSTOMER'))
        .map((u) => ({
          id: u.id,
          email: u.email,
          employeeProfile: { fullName: u.fullName, department: u.roles.includes('SUPER_ADMIN') ? 'Administration' : 'Sales & Holidays' },
          userRoles: u.roles.map((code) => ({ role: { code } })),
        })),
    );
  }

  if (route === 'admin/catalog') {
    return NextResponse.json({
      destinations: DESTINATIONS,
      packages: INITIAL_PACKAGES,
      properties: [{ id: 'prop-1', name: 'Panchgani Luxury 3 BHK Villa', location: 'Panchgani, Maharashtra', status: 'DRAFT' }],
    });
  }

  if (route === 'admin/social/posts') {
    const configured = Boolean(process.env.FACEBOOK_PAGE_ID && process.env.FACEBOOK_PAGE_ACCESS_TOKEN);
    return NextResponse.json({
      config: {
        configured,
        graphVersion: 'v21.0',
        pageIdMasked: configured ? `••••${String(process.env.FACEBOOK_PAGE_ID).slice(-4)}` : null,
      },
      posts: [],
    });
  }

  if (route === 'crm/overview') {
    return NextResponse.json({
      totalLeads: store.leads.length,
      totalBookings: store.bookings.length,
      newLeads: store.leads.filter((l) => l.status === 'NEW_ENQUIRY').length,
      confirmedBookings: store.bookings.filter((b) => b.status === 'BOOKING_CONFIRMED').length,
    });
  }

  if (route === 'crm/leads') {
    return NextResponse.json(store.leads);
  }

  if (route === 'crm/bookings') {
    return NextResponse.json(store.bookings);
  }

  if (route === 'customer/overview') {
    return NextResponse.json({
      upcomingBookings: store.bookings.slice(0, 2),
      enquiriesCount: store.leads.length,
      bookingsCount: store.bookings.length,
      quotationsCount: 1,
    });
  }

  if (route === 'customer/bookings') {
    return NextResponse.json(store.bookings);
  }

  if (route.startsWith('customer/bookings/')) {
    const id = path[2];
    const found = store.bookings.find((b) => b.id === id) || store.bookings[0];
    return NextResponse.json(found);
  }

  if (route === 'customer/enquiries') {
    return NextResponse.json(store.leads);
  }

  if (route === 'customer/quotations' || route === 'customer/payments') {
    return NextResponse.json([]);
  }

  if (route === 'customer/profile') {
    return NextResponse.json(
      user
        ? { fullName: user.fullName, email: user.email, phone: user.phone }
        : { fullName: 'Guest Traveller', email: '', phone: '' },
    );
  }

  return NextResponse.json({ message: `Demo route /api/v1/${route} not configured.` }, { status: 404 });
}

export async function POST(req: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  const { path } = await context.params;
  const route = path.join('/');
  const store = getStore();
  let body: Record<string, unknown> = {};
  try {
    body = await req.json();
  } catch {
    body = {};
  }

  if (route === 'auth/login') {
    const email = String(body.email || '').trim().toLowerCase();
    const user =
      store.users.find((u) => u.email.toLowerCase() === email) ||
      {
        id: `cust-${Date.now()}`,
        email: email || 'customer@hariholidayhome.local',
        fullName: 'Demo User',
        phone: '+91 9800000000',
        roles: ['CUSTOMER'],
      };
    if (!store.users.some((u) => u.email === user.email)) {
      store.users.push(user);
    }
    store.auditLogs.unshift({
      id: `log-${Date.now()}`,
      action: 'LOGIN_LOCAL_DEMO',
      resource: user.email,
      createdAt: new Date().toISOString(),
      user: { email: user.email },
    });
    const res = NextResponse.json({ user });
    res.cookies.set(SESSION_COOKIE, encodeURIComponent(user.email), {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  }

  if (route === 'auth/register') {
    const email = String(body.email || '').trim().toLowerCase();
    const user: DemoUser = {
      id: `cust-${Date.now()}`,
      email,
      fullName: String(body.fullName || 'Traveller'),
      phone: String(body.phone || ''),
      roles: ['CUSTOMER'],
    };
    store.users.push(user);
    const res = NextResponse.json({ user }, { status: 201 });
    res.cookies.set(SESSION_COOKIE, encodeURIComponent(user.email), {
      httpOnly: true,
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  }

  if (route === 'auth/logout') {
    const res = NextResponse.json({ ok: true });
    res.cookies.delete(SESSION_COOKIE);
    return res;
  }

  if (route === 'enquiries') {
    const num = String(store.seq++).padStart(6, '0');
    const referenceNo = `HHH-2027-${num}`;
    store.leads.unshift({
      id: `lead-${Date.now()}`,
      referenceNo,
      name: String(body.name || 'Guest'),
      email: String(body.email || ''),
      whatsappNumber: String(body.whatsappNumber || ''),
      destinationText: String(body.destination || 'Custom Trip'),
      adults: Number(body.adults || 2),
      children: Number(body.children || 0),
      accommodationType: String(body.accommodationType || 'HOTEL'),
      status: 'NEW_ENQUIRY',
      createdAt: new Date().toISOString(),
    });
    store.auditLogs.unshift({
      id: `log-${Date.now()}`,
      action: 'ENQUIRY_CREATED',
      resource: referenceNo,
      createdAt: new Date().toISOString(),
      user: body.email ? { email: String(body.email) } : null,
    });
    return NextResponse.json({ referenceNo, status: 'NEW_ENQUIRY' }, { status: 201 });
  }

  if (route === 'admin/social/facebook/sync') {
    return NextResponse.json(
      {
        syncedCount: 0,
        message: 'Set FACEBOOK_PAGE_ID and FACEBOOK_PAGE_ACCESS_TOKEN in apps/web/.env.local to enable live Facebook sync, or add posts manually below.',
      },
      { status: 400 },
    );
  }

  return NextResponse.json({ ok: true, demoMode: true });
}

export async function PATCH() {
  return NextResponse.json({ ok: true, demoMode: true });
}
