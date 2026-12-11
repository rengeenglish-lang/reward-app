-- Teachers can take points away as well as award them. A zero-point row is still refused.
ALTER TABLE student_point_awards DROP CONSTRAINT IF EXISTS student_point_awards_points_check;
ALTER TABLE student_point_awards ADD CONSTRAINT student_point_awards_points_check
  CHECK (points <> 0 AND points BETWEEN -1000 AND 1000);
