import { Link, useNavigate } from "react-router-dom";
import { Container, Row, Col, Button, Card} from "react-bootstrap";

function NotFound() {
  const navigate = useNavigate();

	return (
		<Container className="py-5">
			<Row className="justify-content-center">
				<Col lg={8}>
					<div className="text-center">
						<h1 className="display-4 fw-bold">404</h1>
						<p className="lead mb-4">Page not found</p>
						<p className="text-muted mb-4">
							The page you’re looking for doesn’t exist or has been moved.
						</p>
						<div className="d-flex gap-2 justify-content-center">
							<Button variant="primary" onClick={() => navigate('/')}>
								Go to Home
							</Button>
							<Button variant="outline-secondary" onClick={() => window.history.back()}>
								Go Back
							</Button>
						</div>
					</div>
					<div className="mt-5">
						<Card className="border-0 shadow-sm">
							<Card.Body>
								<Card.Title>Helpful Links</Card.Title>
								<ul className="list-unstyled mb-0">
									<li className="mb-2">
										<Link to="/records" className="link-primary">View Records</Link>
									</li>
									<li className="mb-2">
										<Link to="/ledger" className="link-primary">Ledger</Link>
									</li>
									<li>
										<Link to="/account" className="link-primary">Account</Link>
									</li>
								</ul>
							</Card.Body>
						</Card>
					</div>
				</Col>
			</Row>
		</Container>
	);
}

export default NotFound;
