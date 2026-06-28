class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    name = Column(String)
    email = Column(String)
    password = Column(String)

class Loan(Base):
    __tablename__ = "loans"

    id = Column(Integer, primary_key=True)
    user_id = Column(Integer)
    loan_name = Column(String)
    amount = Column(Float)
    emi = Column(Float)
    overdue_months = Column(Integer)