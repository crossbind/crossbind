-- An invitation sent by email keeps its address for the team's list, and each keeps who made it for the page its link opens.
ALTER TABLE invitations ADD COLUMN sent_to TEXT;
ALTER TABLE invitations ADD COLUMN invited_by INTEGER;
